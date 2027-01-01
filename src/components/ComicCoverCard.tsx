import { useState, type MouseEvent } from 'react';
import { Maximize2 } from 'lucide-react';

interface ComicCoverCardProps {
  src: string;
  alt: string;
  caption: string;
  onExpand: () => void;
}

export function ComicCoverCard({ src, alt, caption, onExpand }: ComicCoverCardProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setRotation({
      x: (0.5 - py) * 6,
      y: (px - 0.5) * 8,
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <figure className="comic-perspective mx-auto w-full max-w-[430px]">
      {/* Tactile 3:4 hardcover comic book cover — pure unobstructed artwork */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotation.x.toFixed(2)}deg) rotateY(${rotation.y.toFixed(2)}deg)`,
        }}
        className="comic-card-3d group relative aspect-[3/4] w-full overflow-hidden rounded-r-xl rounded-l-[4px] bg-[#171614] shadow-[4px_0_0_0_#EDEAE1,7px_0_0_0_#D8D2C5,0_28px_60px_-20px_rgba(20,19,17,0.48)] ring-1 ring-black/15"
      >
        {!imgFailed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#23211E] via-[#1E2A38] to-[#171614] p-8 text-center text-[#FAF9F6]">
            <p className="font-mono text-xs tracking-wider text-[#D6CEBE]">SAMPUL KOMIK 3D</p>
            <p className="mt-2 font-display text-3xl">Ratu yang Tidak Bertahta</p>
            <p className="mt-2 text-sm text-[#D6CEBE]/85">
              Kisah Punokawan yang Adil dan Bersahaja
            </p>
          </div>
        )}

        {/* Subtle book-spine crease sheen along left binding edge (zero text overlay) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/30 via-white/10 to-transparent"
        />
      </div>

      {/* Caption and expand button cleanly below cover artwork */}
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
        <span>{caption}</span>
        <button
          type="button"
          onClick={onExpand}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#141311]/15 bg-[#FAF9F6] px-3 text-[11px] font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
        >
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span>Perbesar Sampul</span>
        </button>
      </figcaption>
    </figure>
  );
}
