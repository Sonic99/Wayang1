import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff, Maximize2 } from 'lucide-react';
import type { Act, Scene } from '../data/scriptData';
import {
  computeReadingProgress,
  getAdjacentScene,
  getAllScenes,
  getSceneByNumber,
} from '../utils/scriptHelpers';
import { ComicFrame3D } from './ComicFrame3D';

interface ComicReaderProps {
  acts: Act[];
  activeSceneNumber: number;
  showBubbles: boolean;
  onSelectScene: (sceneNumber: number) => void;
  onToggleBubbles: () => void;
  onExpandScene: (scene: Scene) => void;
}

export function ComicReader({
  acts,
  activeSceneNumber,
  showBubbles,
  onSelectScene,
  onToggleBubbles,
  onExpandScene,
}: ComicReaderProps) {
  const allScenes = getAllScenes(acts);
  const current = getSceneByNumber(acts, activeSceneNumber) ?? allScenes[0];
  const prevScene = getAdjacentScene(acts, current.scene.number, 'prev');
  const nextScene = getAdjacentScene(acts, current.scene.number, 'next');
  const progress = computeReadingProgress(current.scene.number, allScenes.length);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('dialog[open]')) return;

      if (event.key === 'ArrowRight' && nextScene) {
        onSelectScene(nextScene.scene.number);
      } else if (event.key === 'ArrowLeft' && prevScene) {
        onSelectScene(prevScene.scene.number);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextScene, onSelectScene, prevScene]);

  return (
    <section
      id="komik-3d"
      aria-labelledby="reader-heading"
      className="scroll-mt-16 border-t border-[#141311]/10 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header + thin progress line */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#57534E]">
              {current.act.isContinuation
                ? 'Komik 3D Interaktif · Lanjutan Kisah'
                : 'Komik 3D Interaktif · Sesuai Naskah Asli'}
            </p>
            <h2
              id="reader-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl"
            >
              {current.act.roman}: {current.act.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleBubbles}
              aria-pressed={showBubbles}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#141311]/15 bg-[#FAF9F6] px-4 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              {showBubbles ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sembunyikan Kutipan</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tampilkan Kutipan</span>
                </>
              )}
            </button>

            {current.scene.visual.kind === 'image' && current.scene.visual.src && (
              <button
                type="button"
                onClick={() => onExpandScene(current.scene)}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#141311]/15 bg-[#FAF9F6] px-4 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Perbesar</span>
              </button>
            )}
          </div>
        </div>

        {/* Reading progress bar */}
        <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-[#141311]/10">
          <div
            className="h-full bg-[#1E3A5F] transition-all duration-300"
            style={{ width: `${progress}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Act selector segmented tabs */}
        <div
          role="tablist"
          aria-label="Pilih Babak"
          className="mt-6 flex flex-wrap gap-2"
        >
          {acts.map((act) => {
            const isActive = act.id === current.act.id;
            return (
              <button
                key={act.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectScene(act.scenes[0].number)}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  isActive
                    ? 'bg-[#1E3A5F] text-[#FAF9F6]'
                    : 'bg-[#F1EFE9] text-[#57534E] hover:text-[#141311]'
                }`}
              >
                <span className="font-mono text-[11px] tabular-nums">{act.roman}</span>
                <span className="hidden lg:inline">{act.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active spread: 3D comic frame + verbatim dialogue rail */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ComicFrame3D
              scene={current.scene}
              totalScenes={allScenes.length}
              showBubbles={showBubbles}
            />

            {/* Scene switcher strip inside reader — cleanly separated Original vs Continuation */}
            <div className="mt-6 flex flex-col gap-4 border-t border-[#141311]/10 pt-5">
              <div className="space-y-2" aria-label="Pilih Adegan">
                <div className="flex flex-wrap items-center gap-1.5">
                  {allScenes
                    .filter(({ act }) => !act.isContinuation)
                    .map(({ scene }) => {
                      const active = scene.number === current.scene.number;
                      return (
                        <button
                          key={scene.number}
                          type="button"
                          onClick={() => onSelectScene(scene.number)}
                          aria-label={`Buka Adegan ${scene.number}: ${scene.title}`}
                          aria-current={active ? 'page' : undefined}
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-[11px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                            active
                              ? 'bg-[#141311] text-[#FAF9F6] font-medium'
                              : 'bg-[#F1EFE9] text-[#57534E] hover:bg-[#E4E0D5] hover:text-[#141311]'
                          }`}
                        >
                          {scene.number}
                        </button>
                      );
                    })}
                </div>
                {allScenes.some(({ act }) => act.isContinuation) && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {allScenes
                      .filter(({ act }) => act.isContinuation)
                      .map(({ scene }) => {
                        const active = scene.number === current.scene.number;
                        return (
                          <button
                            key={scene.number}
                            type="button"
                            onClick={() => onSelectScene(scene.number)}
                            aria-label={`Buka Adegan ${scene.number}: ${scene.title}`}
                            aria-current={active ? 'page' : undefined}
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-[11px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                              active
                                ? 'bg-[#141311] text-[#FAF9F6] font-medium'
                                : 'bg-[#E9EEF5] text-[#1E3A5F] hover:bg-[#D5E0EE]'
                            }`}
                          >
                            {scene.number}
                          </button>
                        );
                      })}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  disabled={!prevScene}
                  onClick={() => prevScene && onSelectScene(prevScene.scene.number)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#141311]/15 bg-[#FAF9F6] px-4 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  disabled={!nextScene}
                  onClick={() => nextScene && onSelectScene(nextScene.scene.number)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#141311] px-4 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#1E3A5F] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Verbatim scene dialogue script */}
          <aside className="rounded-xl border border-[#141311]/10 bg-[#F1EFE9] p-6 lg:col-span-5">
            <p className="font-mono text-xs text-[#57534E] tabular-nums">
              {current.scene.label} · {current.scene.setting}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#141311]">
              {current.scene.title}
            </h3>

            <div className="mt-5 max-h-[520px] space-y-4 overflow-y-auto pr-2">
              {current.scene.entries.map((entry, idx) => {
                if (entry.type === 'narration') {
                  const isEnd =
                    entry.text.includes('TAMAT') || entry.text.includes('BERSAMBUNG');
                  return (
                    <p
                      key={idx}
                      className={
                        isEnd
                          ? 'border-t border-[#141311]/15 pt-4 text-center font-display text-lg font-semibold tracking-wider text-[#141311]'
                          : 'text-sm italic leading-relaxed text-[#57534E]'
                      }
                    >
                      {entry.text}
                    </p>
                  );
                }
                return (
                  <div
                    key={idx}
                    className="border-t border-[#141311]/8 pt-3.5 first:border-t-0 first:pt-0"
                  >
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-xs font-medium tracking-wide text-[#1E3A5F]">
                        {entry.speaker}
                      </span>
                      {entry.stageDirection && (
                        <span className="text-xs italic text-[#57534E]">
                          ({entry.stageDirection})
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#141311]">{entry.text}</p>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>

        {/* All acts visual overview split cleanly: Naskah Asli + Lanjutan Kisah */}
        <div className="mt-16 border-t border-[#141311]/10 pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-xl font-semibold text-[#141311]">
              Galeri Semua Babak
            </h3>
            <span className="font-mono text-xs text-[#57534E] tabular-nums">
              {acts.length} babak · {allScenes.length} adegan
            </span>
          </div>

          <p className="mt-5 font-mono text-[11px] tracking-wide text-[#57534E]">
            Naskah Asli · Babak I–V
          </p>
          <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {acts
              .filter((act) => !act.isContinuation)
              .map((act) => {
                const isActive = act.id === current.act.id;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onSelectScene(act.scenes[0].number)}
                    className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isActive
                        ? 'border-[#1E3A5F] bg-[#F1EFE9]'
                        : 'border-[#141311]/10 bg-[#FAF9F6] hover:border-[#141311]/30'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#171614]">
                      <img
                        src={act.coverImage}
                        alt={act.coverAlt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${act.coverScale ?? ''}`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-3.5">
                      <span className="font-mono text-[11px] text-[#57534E] tabular-nums">
                        {act.roman} · {act.scenes.length} adegan
                      </span>
                      <span className="mt-1 font-display text-sm font-semibold leading-snug text-[#141311]">
                        {act.title}
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>

          {acts.some((act) => act.isContinuation) && (() => {
            const continuationActs = acts.filter((act) => act.isContinuation);
            const firstRoman = continuationActs[0].roman.replace(/^BABAK\s+/i, '');
            const lastRoman = continuationActs[continuationActs.length - 1].roman.replace(/^BABAK\s+/i, '');
            return (
            <>
              <p className="mt-8 font-mono text-[11px] tracking-wide text-[#1E3A5F]">
                Lanjutan Kisah · Babak {firstRoman}–{lastRoman}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {acts
                  .filter((act) => act.isContinuation)
                  .map((act) => {
                    const isActive = act.id === current.act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => onSelectScene(act.scenes[0].number)}
                        className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 sm:flex-row focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                          isActive
                            ? 'border-[#1E3A5F] bg-[#F1EFE9]'
                            : 'border-[#141311]/10 bg-[#FAF9F6] hover:border-[#141311]/30'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#171614] sm:w-48">
                          <img
                            src={act.coverImage}
                            alt={act.coverAlt}
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${act.coverScale ?? ''}`}
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-center p-4">
                          <span className="font-mono text-[11px] text-[#1E3A5F] tabular-nums">
                            {act.roman} · {act.scenes.length} adegan · Lanjutan
                          </span>
                          <span className="mt-1 font-display text-base font-semibold leading-snug text-[#141311]">
                            {act.title}
                          </span>
                          <span className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                            {act.summary}
                          </span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
