#!/usr/bin/env node
/**
 * Real quality measurement from WhatsApp round-trips (see tools/quality/README.md).
 *
 * Input folder layout, one sub-folder per clip:
 *   <dir>/<clip-id>/original.<ext>   the file as filmed (reference)
 *   <dir>/<clip-id>/direct.mp4       original posted to WhatsApp as is, then downloaded back
 *   <dir>/<clip-id>/whatmedia.mp4    WhatMedia output posted to WhatsApp, then downloaded back
 *   <dir>/<clip-id>/info.json        optional: { "name": "...", "type": "Visage, intérieur" }
 *
 * Both received files are compared with the original at the original's display size, at 30 fps,
 * over their common duration. HDR originals are tone-mapped to SDR BT.709 first, so the comparison
 * is made against what a viewer is meant to see.
 *
 * Usage:
 *   node tools/quality/roundtrip.mjs <dir> --whatsapp "2.25.x Android" [--write]
 * Without --write the result goes to tools/quality/out/measurements.json for review.
 * With --write it replaces packages/config/src/measurements.json (then run pnpm test).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith('--'));
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const whatsappVersion = flag('whatsapp');
const write = args.includes('--write');

if (!dir || !whatsappVersion) {
  console.error('Usage: node tools/quality/roundtrip.mjs <dir> --whatsapp "<WhatsApp version and platform>" [--write]');
  process.exit(1);
}

function run(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error(`${cmd} failed:\n${(r.stderr || r.stdout).slice(-2000)}`);
  return `${r.stdout}\n${r.stderr}`;
}

function probe(file) {
  const out = run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', file]);
  const json = JSON.parse(out.slice(0, out.lastIndexOf('}') + 1));
  const v = json.streams.find((s) => s.codec_type === 'video');
  if (!v) throw new Error(`${file}: no video stream`);
  const rotation = Math.abs(
    Number(v.side_data_list?.find((d) => d.rotation !== undefined)?.rotation ?? v.tags?.rotate ?? 0),
  );
  const swap = rotation === 90 || rotation === 270;
  return {
    width: swap ? v.height : v.width,
    height: swap ? v.width : v.height,
    duration: Number(json.format.duration),
    bitrateKbps: Math.round(Number(json.format.bit_rate) / 1000),
    hdr: ['smpte2084', 'arib-std-b67'].includes(v.color_transfer),
  };
}

const even = (n) => Math.max(2, Math.round(n / 2) * 2);

function compare(received, original, ref, duration) {
  const w = even(ref.width);
  const h = even(ref.height);
  const tonemap = ref.hdr
    ? 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,'
    : '';
  const norm = `fps=30,scale=${w}:${h}:flags=bicubic,format=yuv420p,setpts=PTS-STARTPTS`;
  const graph = (filter) =>
    `[0:v]${norm}[d];[1:v]${tonemap}${norm}[r];[d][r]${filter}`;
  const base = ['-hide_banner', '-t', String(duration), '-i', received, '-t', String(duration), '-i', original];
  const vmaf = run('ffmpeg', [...base, '-filter_complex', graph('libvmaf=n_threads=4'), '-f', 'null', '-']).match(
    /VMAF score:\s*([0-9.]+)/,
  );
  const ssim = run('ffmpeg', [...base, '-filter_complex', graph('ssim'), '-f', 'null', '-']).match(/All:([0-9.]+)/);
  const psnr = run('ffmpeg', [...base, '-filter_complex', graph('psnr'), '-f', 'null', '-']).match(/average:([0-9.inf]+)/);
  if (!vmaf || !ssim || !psnr) throw new Error(`could not read metrics for ${received}`);
  return { vmaf: +Number(vmaf[1]).toFixed(1), ssim: +Number(ssim[1]).toFixed(4), psnr: +Number(psnr[1]).toFixed(2) };
}

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : +((s[m - 1] + s[m]) / 2).toFixed(1);
};
const percentile = (xs, p) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil(p * s.length) - 1)];
};

const root = resolve(dir);
const clips = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory());
if (clips.length === 0) throw new Error(`no clip folders in ${root}`);

const results = [];
for (const clip of clips) {
  const folder = join(root, clip.name);
  const files = readdirSync(folder);
  const original = files.find((f) => /^original\./i.test(f));
  if (!original || !files.includes('direct.mp4') || !files.includes('whatmedia.mp4')) {
    console.warn(`skip ${clip.name}: needs original.*, direct.mp4 and whatmedia.mp4`);
    continue;
  }
  const info = existsSync(join(folder, 'info.json')) ? JSON.parse(readFileSync(join(folder, 'info.json'), 'utf8')) : {};
  const refPath = join(folder, original);
  const ref = probe(refPath);
  const direct = probe(join(folder, 'direct.mp4'));
  const wm = probe(join(folder, 'whatmedia.mp4'));
  const duration = +Math.min(ref.duration, direct.duration, wm.duration).toFixed(2);

  console.log(`${clip.name}: ${ref.width}x${ref.height}${ref.hdr ? ' HDR' : ''}, ${duration} s compared`);
  const d = compare(join(folder, 'direct.mp4'), refPath, ref, duration);
  const m = compare(join(folder, 'whatmedia.mp4'), refPath, ref, duration);
  const vmafDelta = +(m.vmaf - d.vmaf).toFixed(1);
  console.log(`  direct VMAF ${d.vmaf}  WhatMedia VMAF ${m.vmaf}  (${vmafDelta >= 0 ? '+' : ''}${vmafDelta})`);

  results.push({
    id: clip.name,
    name: info.name ?? original,
    type: info.type ?? `${ref.width}×${ref.height}${ref.hdr ? ' HDR' : ''}`,
    durationSec: duration,
    metrics: {
      directUpload: { ...d, bitrateKbps: direct.bitrateKbps },
      whatmedia: { ...m, bitrateKbps: wm.bitrateKbps },
      gain: {
        vmafDelta,
        vmafPercent: +(d.vmaf > 0 ? ((m.vmaf - d.vmaf) / d.vmaf) * 100 : 0).toFixed(1),
        ssimDelta: +(m.ssim - d.ssim).toFixed(4),
      },
    },
  });
}

if (results.length === 0) throw new Error('no complete clip folder');

const ffmpegVersion = run('ffmpeg', ['-version']).split('\n')[0].replace(/^ffmpeg version\s+/, '').split(' ')[0];
const gains = results.map((r) => r.metrics.gain.vmafPercent);
const output = {
  status: 'published',
  method: 'whatsapp-roundtrip',
  timestamp: new Date().toISOString(),
  whatsappVersion,
  environment: {
    ffmpegVersion,
    platform: process.platform,
    protocol: 'WhatsApp round-trip, libvmaf default model, 30 fps, original display size (tools/quality/README.md)',
  },
  summary: {
    medianVmafDirect: median(results.map((r) => r.metrics.directUpload.vmaf)),
    medianVmafWhatMedia: median(results.map((r) => r.metrics.whatmedia.vmaf)),
    medianGainPercent: median(gains),
    p95GainPercent: percentile(gains, 0.95),
  },
  results,
};

const target = write
  ? join(process.cwd(), 'packages', 'config', 'src', 'measurements.json')
  : join(process.cwd(), 'tools', 'quality', 'out', 'measurements.json');
mkdirSync(join(target, '..'), { recursive: true });
writeFileSync(target, `${JSON.stringify(output, null, 2)}\n`);
console.log(`\n${results.length} clip(s). Median VMAF: direct ${output.summary.medianVmafDirect}, WhatMedia ${output.summary.medianVmafWhatMedia}`);
console.log(`Written to ${target}`);
