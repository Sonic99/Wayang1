import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Scene } from '../data/scriptData';

interface LightboxModalProps {
  scene: Scene | null;
  onClose: () => void;
}

export function LightboxModal({ scene, onClose }: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (scene && !dialog.open) {
      dialog.showModal();
    } else if (!scene && dialog.open) {
      dialog.close();
    }
  }, [scene]);

  if (!scene || !scene.visual.src) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-label={`Ilustrasi penuh ${scene.label} — ${scene.title}`}
      className="fixed inset-0 m-auto max-h-[92vh] w-[94vw] max-w-6xl overflow-hidden rounded-2xl bg-[#141311] p-0 text-[#FAF9F6] backdrop:bg-black/80 backdrop:backdrop-blur-xs"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <div className="min-w-0">
          <p className="font-mono text-xs text-[#D6CEBE] tabular-nums">
            {scene.label} · {scene.setting}
          </p>
          <h3 className="truncate font-display text-lg text-[#FAF9F6]">{scene.title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau penuh"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#FAF9F6] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="relative flex max-h-[calc(92vh-72px)] items-center justify-center overflow-hidden bg-[#0E0D0C] p-3 sm:p-6">
        <img
          src={scene.visual.src}
          alt={scene.visual.alt}
          referrerPolicy="no-referrer"
          className={`max-h-[78vh] w-auto rounded-lg object-contain ${scene.visual.scale ?? ''}`}
        />
      </div>
    </dialog>
  );
}
