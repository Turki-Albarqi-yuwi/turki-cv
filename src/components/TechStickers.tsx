import { useRef, useState, type PointerEvent } from 'react';
import { assetUrl } from '../utils/asset';

export interface StickerConfig {
  id: string;
  label: string;
  logo: string;
  tilt: number;
  floatDelay: string;
  /** Desktop margin placement */
  side?: 'left' | 'right';
  topPercent?: number;
}

const DESKTOP_STICKERS: StickerConfig[] = [
  { id: 'ts', label: 'TypeScript', logo: '/logos/typescript.svg', tilt: -7, floatDelay: '0s', side: 'left', topPercent: 11 },
  { id: 'bash', label: 'Bash', logo: '/logos/bash.svg', tilt: 6, floatDelay: '0.8s', side: 'right', topPercent: 16 },
  { id: 'mysql', label: 'MySQL', logo: '/logos/mysql.svg', tilt: -8, floatDelay: '1.5s', side: 'left', topPercent: 32 },
  { id: 't3code', label: 'T3 Code', logo: '/logos/t3code.svg', tilt: 7, floatDelay: '0.4s', side: 'right', topPercent: 38 },
  { id: 'opencode', label: 'OpenCode', logo: '/logos/opencode.svg', tilt: -5, floatDelay: '1.2s', side: 'left', topPercent: 56 },
  { id: 'git', label: 'Git', logo: '/logos/git.svg', tilt: 8, floatDelay: '2.0s', side: 'right', topPercent: 62 },
  { id: 'github', label: 'GitHub', logo: '/logos/github.svg', tilt: -6, floatDelay: '0.6s', side: 'left', topPercent: 78 },
  { id: 'pinescript', label: 'Pine Script', logo: '/logos/pinescript.svg', tilt: 5, floatDelay: '1.4s', side: 'right', topPercent: 84 },
];

export const STRIP_STICKERS_TOP: StickerConfig[] = [
  { id: 'strip-linux-1', label: 'Linux', logo: '/logos/linux.svg', tilt: -8, floatDelay: '0s' },
  { id: 'strip-go', label: 'Go', logo: '/logos/go.svg', tilt: 6, floatDelay: '0.6s' },
  { id: 'strip-python', label: 'Python', logo: '/logos/python.svg', tilt: -5, floatDelay: '1.2s' },
  { id: 'strip-antigravity', label: 'Antigravity', logo: '/logos/antigravity.png', tilt: 7, floatDelay: '1.8s' },
];

export const STRIP_STICKERS_MID: StickerConfig[] = [
  { id: 'strip-pg', label: 'PostgreSQL', logo: '/logos/postgresql.svg', tilt: -6, floatDelay: '0.2s' },
  { id: 'strip-pi', label: 'Pi Agent', logo: '/logos/pi-agent.svg', tilt: 7, floatDelay: '0.9s' },
  { id: 'strip-redhat', label: 'Red Hat', logo: '/logos/redhat.svg', tilt: -7, floatDelay: '1.5s' },
];

export const STRIP_STICKERS_LOWER: StickerConfig[] = [
  { id: 'strip-aws', label: 'AWS', logo: '/logos/aws.svg', tilt: -7, floatDelay: '0.3s' },
  { id: 'strip-oss', label: 'Open Source', logo: '/logos/opensource.svg', tilt: 5, floatDelay: '1.0s' },
  { id: 'strip-linux-2', label: 'Linux', logo: '/logos/linux.svg', tilt: -6, floatDelay: '1.6s' },
];

function DraggableSticker({
  sticker,
  floating = false,
}: {
  sticker: StickerConfig;
  floating?: boolean;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragState = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragState.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragState.current || dragState.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    setOffset({
      x: dragState.current.originX + dx,
      y: dragState.current.originY + dy,
    });
  };

  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (dragState.current?.pointerId === e.pointerId) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      dragState.current = null;
      setDragging(false);
    }
  };

  const onDoubleClick = () => {
    setOffset({ x: 0, y: 0 });
  };

  const positionStyle: React.CSSProperties = floating
    ? {
        position: 'absolute',
        top: `${sticker.topPercent ?? 20}%`,
        ...(sticker.side === 'left'
          ? { left: 'clamp(12px, 2vw, 32px)' }
          : { right: 'clamp(12px, 2vw, 32px)' }),
      }
    : {
        position: 'relative',
      };

  return (
    <button
      type="button"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDoubleClick={onDoubleClick}
      aria-label={`${sticker.label} sticker (drag to move, double-click to reset)`}
      title={`${sticker.label} · drag me!`}
      style={{
        ...positionStyle,
        ['--sticker-tilt' as string]: `${sticker.tilt}deg`,
        ['--drag-x' as string]: `${offset.x}px`,
        ['--drag-y' as string]: `${offset.y}px`,
        ['--float-delay' as string]: sticker.floatDelay,
      }}
      className={`taped-sticker no-print select-none ${
        dragging ? 'is-dragging z-50' : 'z-20'
      }`}
    >
      <img
        src={assetUrl(sticker.logo)}
        alt={sticker.label}
        draggable={false}
        className="pointer-events-none h-7 w-7 object-contain sm:h-8 sm:w-8"
      />
    </button>
  );
}

/** Desktop side-margin floating stickers across the entire page */
export function MarginStickers() {
  return (
    <div
      aria-hidden="false"
      className="no-print pointer-events-none absolute inset-0 hidden overflow-visible 2xl:block"
    >
      {DESKTOP_STICKERS.map((s) => (
        <DraggableSticker key={s.id} sticker={s} floating />
      ))}
    </div>
  );
}

/** Playful taped sticker strip between sections (visible on mobile & desktop!) */
export function StickerCluster({
  stickers,
  align = 'end',
}: {
  stickers: StickerConfig[];
  align?: 'start' | 'center' | 'end';
}) {
  const alignClass =
    align === 'start'
      ? 'justify-start'
      : align === 'center'
        ? 'justify-center'
        : 'justify-end';

  return (
    <div
      className={`no-print relative flex min-h-[clamp(86px,12svh,140px)] flex-wrap items-center gap-6 px-2 py-6 sm:gap-8 sm:px-8 ${alignClass}`}
    >
      {stickers.map((s, idx) => (
        <div
          key={s.id}
          style={{
            marginTop: idx % 2 === 1 ? '12px' : '-6px',
          }}
        >
          <DraggableSticker sticker={s} />
        </div>
      ))}
    </div>
  );
}
