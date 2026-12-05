import { useEffect, useRef, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { songDownloadUrl } from '@/lib/music/download';
import type { MusicTrack } from '@/lib/music/types';

/** Starts the attachment download in a hidden frame so the page (and playback) stays put. */
function startDownload(url: string) {
  const frame = document.createElement('iframe');
  frame.style.display = 'none';
  frame.src = url;
  document.body.appendChild(frame);
  window.setTimeout(() => frame.remove(), 60_000);
}

export function DownloadButton({ track, player = false, iconOnly = false }: { track: MusicTrack; player?: boolean; iconOnly?: boolean }) {
  const url = songDownloadUrl(track);
  const label = `Download ${track.title}`;
  const [downloading, setDownloading] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const idleText = player ? 'Download' : 'Download song';
  const content = downloading
    ? <><Loader2 className="animate-spin" />{!iconOnly && <span>Downloading…</span>}</>
    : <><Download />{!iconOnly && <span>{idleText}</span>}</>;
  const className = iconOnly ? 'song-icon-control' : player ? 'player-control' : '';
  const variant = player || iconOnly ? 'ghost' : 'outline';
  if (!url) return <Button variant={variant} size={iconOnly ? 'icon' : 'default'} className={className} disabled aria-label={label} title="Download unavailable">{content}</Button>;
  return <Button
    type="button"
    variant={variant}
    size={iconOnly ? 'icon' : 'default'}
    className={className}
    aria-label={downloading ? `Downloading ${track.title}` : label}
    aria-busy={downloading}
    title={label}
    disabled={downloading}
    onClick={() => {
      startDownload(url);
      setDownloading(true);
      timer.current = window.setTimeout(() => setDownloading(false), 4000);
    }}
  >{content}</Button>;
}
