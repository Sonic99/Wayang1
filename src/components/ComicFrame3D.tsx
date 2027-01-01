import { useState, type MouseEvent } from 'react';
import type { Scene } from '../data/scriptData';

interface ComicFrame3DProps {
  scene: Scene;
  totalScenes: number;
  showBubbles: boolean;
}

export function ComicFrame3D({ scene, totalScenes, showBubbles }: ComicFrame3DProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setRotation({
      x: (0.5 - py) * 5,
      y: (px - 0.5) * 6,
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  const { visual } = scene;
  const shouldShowFallback = !visual.src || imgFailed;

  return (
    <figure className="comic-perspective w-full">
      {/* Unobstructed pure 3D artwork — zero overlaid text boxes or scrims */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotation.x.toFixed(2)}deg) rotateY(${rotation.y.toFixed(2)}deg)`,
        }}
        className="comic-card-3d relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#171614] shadow-[0_24px_60px_-20px_rgba(20,19,17,0.42)] ring-1 ring-black/15"
      >
        {!shouldShowFallback ? (
          <img
            key={`${scene.number}-${visual.src}`}
            src={visual.src}
            alt={visual.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{ objectPosition: visual.objectPosition ?? 'center center' }}
            className={`h-full w-full object-cover transition-transform duration-300 ${visual.scale ?? ''}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#23211E] via-[#1E2A38] to-[#171614] p-8 text-center text-[#FAF9F6]">
            <p className="font-mono text-xs tracking-wider text-[#D6CEBE]">{scene.label}</p>
            <p className="mt-2 font-display text-2xl">{scene.title}</p>
            <p className="mt-1 text-sm text-[#D6CEBE]/80">{scene.setting}</p>
          </div>
        )}
      </div>

      {/* Caption strip below artwork */}
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
        <span>{visual.caption}</span>
        <span className="font-mono tabular-nums">
          {scene.label} · {String(scene.number).padStart(2, '0')} / {String(totalScenes).padStart(2, '0')}
        </span>
      </figcaption>

      {/* Highlight dialogue quote boxes cleanly BELOW the image (never overlapping) */}
      {showBubbles && visual.highlightBubbles.length > 0 && (
        <div
          data-testid="scene-quote-strip"
          className={`mt-4 grid grid-cols-1 gap-3 ${
            visual.highlightBubbles.length > 1 ? 'sm:grid-cols-2' : ''
          }`}
        >
          {visual.highlightBubbles.map((bubble, idx) => (
            <div
              key={`${scene.number}-${idx}-${bubble.speaker}`}
              className="rounded-xl border border-[#141311]/12 bg-[#FAF9F6] px-4 py-3 text-[#141311] shadow-[0_6px_18px_-12px_rgba(20,19,17,0.28)]"
            >
              <p className="font-mono text-[10px] font-medium tracking-wide text-[#1E3A5F]">
                {bubble.speaker}
              </p>
              <p className="mt-1 text-sm leading-snug text-[#141311]">“{bubble.text}”</p>
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}
