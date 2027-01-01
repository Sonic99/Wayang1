import { Search, X } from 'lucide-react';
import type { Act } from '../data/scriptData';
import {
  countDialoguesBySpeaker,
  filterScriptEntries,
  getUniqueSpeakers,
} from '../utils/scriptHelpers';

interface ScriptArchiveProps {
  acts: Act[];
  searchQuery: string;
  selectedSpeaker: string;
  onSearchChange: (value: string) => void;
  onSpeakerChange: (speaker: string) => void;
  onJumpToComicScene: (sceneNumber: number) => void;
}

export function ScriptArchive({
  acts,
  searchQuery,
  selectedSpeaker,
  onSearchChange,
  onSpeakerChange,
  onJumpToComicScene,
}: ScriptArchiveProps) {
  const speakers = getUniqueSpeakers(acts);
  const counts = countDialoguesBySpeaker(acts);
  const filteredScenes = filterScriptEntries(acts, searchQuery, selectedSpeaker);

  const hasFilters = searchQuery.trim().length > 0 || selectedSpeaker !== 'SEMUA';

  return (
    <section
      id="naskah-asli"
      aria-labelledby="naskah-heading"
      className="border-t border-[#141311]/10 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#57534E]">
              Arsip Lengkap · Naskah Asli &amp; Lanjutan
            </p>
            <h2
              id="naskah-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#141311] sm:text-4xl"
            >
              Naskah Asli: Ratu yang Tidak Bertahta
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="cari-naskah" className="sr-only">
              Cari dialog atau adegan dalam naskah
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
              aria-hidden="true"
            />
            <input
              id="cari-naskah"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Cari dialog atau adegan…"
              className="h-10 w-full rounded-lg border border-[#141311]/15 bg-[#FAF9F6] pl-9 pr-3 text-sm text-[#141311] placeholder:text-[#57534E]/75 focus:border-[#1E3A5F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]/20"
            />
          </div>
        </div>

        {/* Speaker filter bar */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#141311]/10 pb-5">
          <button
            type="button"
            onClick={() => onSpeakerChange('SEMUA')}
            className={`inline-flex h-9 items-center rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
              selectedSpeaker === 'SEMUA'
                ? 'bg-[#141311] text-[#FAF9F6]'
                : 'bg-[#F1EFE9] text-[#57534E] hover:text-[#141311]'
            }`}
          >
            Semua Tokoh
          </button>
          {speakers.map((speaker) => {
            const active = selectedSpeaker === speaker;
            return (
              <button
                key={speaker}
                type="button"
                onClick={() => onSpeakerChange(speaker)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                  active
                    ? 'bg-[#1E3A5F] text-[#FAF9F6]'
                    : 'bg-[#F1EFE9] text-[#57534E] hover:text-[#141311]'
                }`}
              >
                <span>{speaker}</span>
                <span className="font-mono text-[10px] opacity-75 tabular-nums">
                  {counts[speaker] ?? 0}
                </span>
              </button>
            );
          })}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSpeakerChange('SEMUA');
              }}
              className="ml-auto inline-flex h-9 items-center gap-1 px-2 text-xs font-medium text-[#57534E] hover:text-[#141311]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atur Ulang</span>
            </button>
          )}
        </div>

        {/* Empty state */}
        {filteredScenes.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-xl text-[#141311]">Tidak ada kutipan yang cocok</p>
            <p className="mt-2 text-sm text-[#57534E]">
              Coba kata kunci lain atau pilih “Semua Tokoh” untuk membaca seluruh naskah asli.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onSpeakerChange('SEMUA');
              }}
              className="mt-5 inline-flex h-10 items-center rounded-lg bg-[#141311] px-5 text-xs font-medium text-[#FAF9F6] hover:bg-[#1E3A5F]"
            >
              Tampilkan Semua Naskah
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-12">
            {filteredScenes.map(({ act, scene, entries }) => (
              <article
                key={scene.number}
                className="border-b border-[#141311]/10 pb-10 last:border-b-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#57534E] tabular-nums">
                      {act.roman}: {act.title} · {scene.label}
                      {act.isContinuation ? ' · Lanjutan Kisah' : ''}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#141311]">
                      {scene.setting}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToComicScene(scene.number)}
                    className="text-xs font-medium text-[#1E3A5F] underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                  >
                    Buka panel komik
                  </button>
                </div>

                <div className="mt-5 max-w-2xl space-y-3.5">
                  {entries.map((entry, idx) => {
                    if (entry.type === 'narration') {
                      const isEnd =
                        entry.text.includes('TAMAT') || entry.text.includes('BERSAMBUNG');
                      return (
                        <p
                          key={idx}
                          className={
                            isEnd
                              ? 'pt-4 font-display text-lg font-semibold tracking-wider text-[#141311]'
                              : 'text-[15px] italic leading-relaxed text-[#57534E]'
                          }
                        >
                          {entry.text}
                        </p>
                      );
                    }
                    return (
                      <p key={idx} className="text-[15px] leading-relaxed text-[#141311]">
                        <span className="font-mono text-xs font-medium tracking-wide text-[#1E3A5F]">
                          {entry.speaker}:
                        </span>{' '}
                        {entry.stageDirection && (
                          <span className="italic text-[#57534E]">({entry.stageDirection}) </span>
                        )}
                        <span>{entry.text}</span>
                      </p>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
