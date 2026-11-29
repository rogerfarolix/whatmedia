import React from 'react';
import type { MediaInfo } from '@whatmedia/core';
import { useTranslation } from '../i18n/useTranslation';
import { formatDuration } from '../utils/format';

export interface EditState {
  trimStart: number;
  /** undefined = until the end of the video */
  trimEnd?: number;
  /** 9:16 crop window position: 0 = left, 0.5 = centre, 1 = right */
  cropX: number;
}

interface Props {
  file: File;
  info: MediaInfo;
  edit: EditState;
  onChange: (next: EditState) => void;
  crop916: boolean;
  onToggleCrop916: (v: boolean) => void;
}

/** Minimum length kept by the trim, in seconds */
const MIN_KEEP = 1;

/**
 * Video preview with a 9:16 crop window the user can drag (landscape videos only) and a trim
 * range (start and end handles). Everything stays on the device.
 */
export const MediaEditor: React.FC<Props> = ({ file, info, edit, onChange, crop916, onToggleCrop916 }) => {
  const { t } = useTranslation();
  const [url, setUrl] = React.useState<string | null>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);
  const dragRef = React.useRef<{ x: number; cropX: number } | null>(null);
  const id = React.useId();

  React.useEffect(() => {
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  const duration = info.durationSec ?? 0;
  const end = edit.trimEnd ?? duration;
  const landscape = info.width > info.height;
  // Width of the 9:16 window as a share of the frame width
  const windowShare = landscape ? Math.min(1, (info.height * 9) / 16 / info.width) : 1;
  const step = duration > 120 ? 1 : 0.1;

  const seek = (sec: number) => {
    const v = videoRef.current;
    if (v && Number.isFinite(sec)) v.currentTime = Math.min(Math.max(0, sec), Math.max(0, duration - 0.05));
  };

  const setStart = (v: number) => {
    const s = Math.min(Math.max(0, v), end - MIN_KEEP);
    onChange({ ...edit, trimStart: Math.max(0, s) });
    seek(s);
  };
  const setEnd = (v: number) => {
    const e = Math.max(Math.min(duration, v), edit.trimStart + MIN_KEEP);
    onChange({ ...edit, trimEnd: e >= duration - 0.05 ? undefined : e });
    seek(e);
  };

  // Drag the crop window over the preview
  const onPointerDown = (e: React.PointerEvent) => {
    if (!crop916 || !landscape) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, cropX: edit.cropX };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    const frame = frameRef.current;
    if (!d || !frame) return;
    const free = frame.clientWidth * (1 - windowShare);
    if (free <= 0) return;
    const next = Math.min(1, Math.max(0, d.cropX + (e.clientX - d.x) / free));
    onChange({ ...edit, cropX: Math.round(next * 100) / 100 });
  };
  const onPointerUp = () => {
    dragRef.current = null;
  };

  const kept = Math.max(0, end - edit.trimStart);
  const trimmed = edit.trimStart > 0 || edit.trimEnd !== undefined;

  return (
    <div className="flex flex-col gap-4">
      {url && (
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-2xl bg-black select-none touch-none"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <video
            ref={videoRef}
            src={`${url}#t=${edit.trimStart || 0.1}`}
            preload="metadata"
            muted
            playsInline
            controls={!crop916}
            aria-label={t('previewLabel')}
            className="block w-full max-h-[50vh] object-contain"
          />
          {crop916 && landscape && (
            <>
              {/* Dimmed areas that will be cut, and the kept 9:16 window */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 bg-black/60"
                style={{ width: `${(1 - windowShare) * edit.cropX * 100}%` }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 bg-black/60"
                style={{ width: `${(1 - windowShare) * (1 - edit.cropX) * 100}%` }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 border-2 border-[var(--wm-signal)] rounded-lg cursor-grab active:cursor-grabbing"
                style={{ left: `${(1 - windowShare) * edit.cropX * 100}%`, width: `${windowShare * 100}%` }}
              />
            </>
          )}
        </div>
      )}

      {landscape && (
        <div className="flex flex-col gap-3 p-3 rounded-lg bg-[var(--wm-paper)] border border-[var(--wm-border)]">
          <label className="flex items-start gap-3 min-h-11 cursor-pointer">
            <input
              type="checkbox"
              checked={crop916}
              onChange={(e) => onToggleCrop916(e.target.checked)}
              className="mt-0.5 accent-[var(--wm-signal)] w-5 h-5 shrink-0 cursor-pointer"
            />
            <span className="flex flex-col text-xs">
              <span className="font-semibold text-[var(--wm-ink)]">{t('cropVerticalLabel')}</span>
              <span className="text-[11px] text-[var(--wm-muted)]">{t('cropVerticalHint')}</span>
            </span>
          </label>
          {crop916 && (
            <div className="flex flex-col gap-1">
              <label htmlFor={`${id}-crop`} className="text-xs font-semibold text-[var(--wm-ink)]">
                {t('cropPosition')}
              </label>
              <input
                id={`${id}-crop`}
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={edit.cropX}
                onChange={(e) => onChange({ ...edit, cropX: Number(e.target.value) })}
                aria-valuetext={
                  edit.cropX < 0.34 ? t('cropLeft') : edit.cropX > 0.66 ? t('cropRight') : t('cropCenter')
                }
                className="w-full h-11 accent-[var(--wm-signal)]"
              />
              <span className="flex justify-between text-[11px] text-[var(--wm-muted)]" aria-hidden="true">
                <span>{t('cropLeft')}</span>
                <span>{t('cropCenter')}</span>
                <span>{t('cropRight')}</span>
              </span>
              <span className="text-[11px] text-[var(--wm-muted)]">{t('cropDragHint')}</span>
            </div>
          )}
        </div>
      )}

      {duration > MIN_KEEP * 2 && (
        <fieldset className="flex flex-col gap-2 border-0 p-0 m-0 min-w-0">
          <legend className="text-xs font-semibold text-[var(--wm-muted)] uppercase tracking-wider mb-2">
            {t('trimTitle')}
          </legend>
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1">
            <label htmlFor={`${id}-start`} className="text-xs font-semibold text-[var(--wm-ink)]">
              {t('trimStart')}
            </label>
            <input
              id={`${id}-start`}
              type="range"
              min={0}
              max={duration}
              step={step}
              value={edit.trimStart}
              onChange={(e) => setStart(Number(e.target.value))}
              aria-valuetext={formatDuration(edit.trimStart)}
              className="w-full h-11 accent-[var(--wm-signal)]"
            />
            <span className="text-xs tabular-nums text-[var(--wm-ink)] w-12 text-right">{formatDuration(edit.trimStart)}</span>

            <label htmlFor={`${id}-end`} className="text-xs font-semibold text-[var(--wm-ink)]">
              {t('trimEnd')}
            </label>
            <input
              id={`${id}-end`}
              type="range"
              min={0}
              max={duration}
              step={step}
              value={end}
              onChange={(e) => setEnd(Number(e.target.value))}
              aria-valuetext={formatDuration(end)}
              className="w-full h-11 accent-[var(--wm-signal)]"
            />
            <span className="text-xs tabular-nums text-[var(--wm-ink)] w-12 text-right">{formatDuration(end)}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[var(--wm-muted)]">
            <span>{t('trimKept', { d: formatDuration(kept) })}</span>
            {trimmed && (
              <button
                type="button"
                onClick={() => {
                  onChange({ ...edit, trimStart: 0, trimEnd: undefined });
                  seek(0);
                }}
                className="min-h-11 px-2 underline text-[var(--wm-ink)]"
              >
                {t('trimReset')}
              </button>
            )}
          </div>
        </fieldset>
      )}
    </div>
  );
};
