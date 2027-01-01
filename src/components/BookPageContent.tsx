import { BookOpen, Download, Maximize2, Sparkles } from 'lucide-react';
import type { Act, CharacterProfile, Scene } from '../data/scriptData';
import type { BookSpread } from '../utils/bookPages';
import { getSpreadIndexByAct } from '../utils/bookPages';

interface BookPageContentProps {
  spread: BookSpread;
  side: 'left' | 'right';
  acts: Act[];
  spreads: BookSpread[];
  characters: CharacterProfile[];
  totalScenes: number;
  isExportingPdf?: boolean;
  onJumpToSpread: (index: number) => void;
  onExpandScene: (scene: Scene) => void;
  onExportPdf: () => void;
  onFilterCharacter?: (speakerKey: string) => void;
}

export function BookPageContent({
  spread,
  side,
  acts,
  spreads,
  characters,
  totalScenes,
  isExportingPdf,
  onJumpToSpread,
  onExpandScene,
  onExportPdf,
  onFilterCharacter,
}: BookPageContentProps) {
  const originalActs = acts.filter((a) => !a.isContinuation);
  const continuationActs = acts.filter((a) => a.isContinuation);

  // TITLE / PRAKATA SPREAD
  if (spread.kind === 'title') {
    if (side === 'left') {
      return (
        <div className="flex h-full flex-col justify-between p-8 lg:p-10">
          <div className="flex items-center justify-between border-b border-[#141311]/10 pb-3">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#57534E]">
              Edisi Kolektor
            </span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#8B6914]">
              Komik 3D Interaktif
            </span>
          </div>

          <div className="my-auto py-4">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E3A5F]">
              Catatan Edisi
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#141311]">
              Prakata Pembaca
            </h3>
            <div className="mt-3 h-[2px] w-12 bg-[#8B6914]" />
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#57534E]">
              Buku ini menghimpun kisah lengkap Semar, Gareng, Petruk, dan Bagong dalam dua
              bagian utuh: lima babak naskah asli (<strong className="font-medium text-[#141311]">Babak I–V</strong>)
              sesuai dialog asli, serta empat babak lanjutan kisah (<strong className="font-medium text-[#141311]">Babak VI–IX</strong>)
              yang meneruskan perjalanan mereka di Desa Banyu Kering dan Kampung Teluk Teduh.
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#57534E]">
              Setiap ilustrasi 3D ditampilkan bersih tanpa teks yang menutupi gambar agar keindahan
              suasana dan ekspresi setiap tokoh dapat dinikmati seutuhnya.
            </p>

            <blockquote className="mt-6 border-l-2 border-[#8B6914] pl-4">
              <p className="font-display text-sm italic leading-relaxed text-[#141311]">
                “Aku tidak punya beras untuk dibagikan, tapi aku punya telinga.”
              </p>
              <footer className="mt-1.5 font-mono text-[10px] text-[#57534E]">
                Semar · Babak I, Adegan 2
              </footer>
            </blockquote>
          </div>

          <div className="flex items-center justify-between border-t border-[#141311]/10 pt-3 font-mono text-[10px] text-[#57534E]">
            <span>{acts.length} Babak · {totalScenes} Adegan</span>
            <span>i</span>
          </div>
        </div>
      );
    }

    return (
      <div className="flex h-full flex-col justify-between p-8 text-center lg:p-10">
        <div className="flex items-center justify-end border-b border-[#141311]/10 pb-3">
          <span className="font-mono text-[10px] tracking-widest uppercase text-[#57534E]">
            Halaman Judul
          </span>
        </div>

        <div className="my-auto flex flex-col items-center py-4">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase text-[#8B6914]">
            <span className="h-[1px] w-6 bg-[#8B6914]/60" />
            <span>Buku Komik 3D</span>
            <span className="h-[1px] w-6 bg-[#8B6914]/60" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#141311] lg:text-[2.5rem]">
            Ratu yang Tidak Bertahta
          </h2>
          <p className="mt-3 font-display text-lg font-medium text-[#1E3A5F]">
            Kisah Punokawan yang Adil dan Bersahaja
          </p>

          <div className="my-6 flex items-center gap-3 text-[#8B6914]">
            <span className="h-[1px] w-12 bg-[#8B6914]/40" />
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span className="h-[1px] w-12 bg-[#8B6914]/40" />
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-[#57534E]">
            Versi buku lengkap interaktif dengan animasi buka halaman halus dan unduhan file PDF
            siap simpan.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onJumpToSpread(2)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-4 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#152B48] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Buka Daftar Isi</span>
            </button>
            <button
              type="button"
              onClick={onExportPdf}
              disabled={isExportingPdf}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#141311]/20 bg-[#FAF9F6] px-4 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isExportingPdf ? 'Menyiapkan…' : 'Unduh PDF'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#141311]/10 pt-3 font-mono text-[10px] text-[#57534E]">
          <span>Ratu yang Tidak Bertahta</span>
          <span>ii</span>
        </div>
      </div>
    );
  }

  // TABLE OF CONTENTS SPREAD
  if (spread.kind === 'toc') {
    if (side === 'left') {
      return (
        <div className="flex h-full flex-col justify-between p-7 lg:p-9">
          <div className="flex items-center justify-between border-b border-[#141311]/10 pb-2.5">
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#57534E]">
              Daftar Isi · Bagian Pertama
            </span>
            <span className="font-mono text-[10px] text-[#8B6914]">Naskah Asli</span>
          </div>

          <div className="my-3 flex flex-1 flex-col gap-2 overflow-y-auto pr-1 book-scroll">
            <h3 className="font-display text-xl font-semibold text-[#141311]">
              Naskah Asli · Babak I–V
            </h3>
            <p className="mb-1 text-xs text-[#57534E]">
              Klik babak mana pun untuk langsung membuka halamannya.
            </p>
            <div className="space-y-2">
              {originalActs.map((act) => {
                const targetIdx = getSpreadIndexByAct(spreads, act.id);
                const targetSpread = spreads[targetIdx];
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onJumpToSpread(targetIdx)}
                    className="group flex w-full items-center gap-3 rounded-lg border border-[#141311]/10 bg-[#FAF9F6] p-2 text-left transition-all hover:border-[#1E3A5F]/40 hover:bg-[#F1EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                  >
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded bg-[#171614]">
                      <img
                        src={act.coverImage}
                        alt={act.coverAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] text-[#57534E]">
                        {act.roman} · {act.scenes.length} adegan
                      </p>
                      <p className="truncate font-display text-sm font-semibold text-[#141311] group-hover:text-[#1E3A5F]">
                        {act.title}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#8B6914]">
                      Hal. {targetSpread?.leftPageNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#141311]/10 pt-2.5 font-mono text-[10px] text-[#57534E]">
            <span>Ratu yang Tidak Bertahta</span>
            <span>iii</span>
          </div>
        </div>
      );
    }

    const charactersSpread = spreads.find((s) => s.kind === 'characters');
    return (
      <div className="flex h-full flex-col justify-between p-7 lg:p-9">
        <div className="flex items-center justify-between border-b border-[#141311]/10 pb-2.5">
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#1E3A5F]">
            Daftar Isi · Bagian Kedua
          </span>
          <span className="font-mono text-[10px] text-[#1E3A5F]">Lanjutan Kisah</span>
        </div>

        <div className="my-3 flex flex-1 flex-col gap-2 overflow-y-auto pr-1 book-scroll">
          <h3 className="font-display text-xl font-semibold text-[#141311]">
            Lanjutan Kisah · Babak VI–IX
          </h3>
          <p className="mb-1 text-xs text-[#57534E]">
            Perjalanan baru di Banyu Kering dan Teluk Teduh.
          </p>
          <div className="space-y-2">
            {continuationActs.map((act) => {
              const targetIdx = getSpreadIndexByAct(spreads, act.id);
              const targetSpread = spreads[targetIdx];
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => onJumpToSpread(targetIdx)}
                  className="group flex w-full items-center gap-3 rounded-lg border border-[#1E3A5F]/15 bg-[#F4F7FB] p-2 text-left transition-all hover:border-[#1E3A5F]/50 hover:bg-[#E9EFF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  <div className="h-12 w-16 shrink-0 overflow-hidden rounded bg-[#171614]">
                    <img
                      src={act.coverImage}
                      alt={act.coverAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] text-[#1E3A5F]">
                      {act.roman} · {act.scenes.length} adegan
                    </p>
                    <p className="truncate font-display text-sm font-semibold text-[#141311] group-hover:text-[#1E3A5F]">
                      {act.title}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#1E3A5F]">
                    Hal. {targetSpread?.leftPageNumber}
                  </span>
                </button>
              );
            })}

            {charactersSpread && (
              <button
                type="button"
                onClick={() => onJumpToSpread(charactersSpread.index)}
                className="mt-2 flex w-full items-center justify-between rounded-lg border border-dashed border-[#8B6914]/40 bg-[#FAF6EC] px-3.5 py-2.5 text-left transition-colors hover:bg-[#F3ECDA]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wide text-[#8B6914]">
                    Lampiran Tokoh
                  </p>
                  <p className="font-display text-sm font-semibold text-[#141311]">
                    Galeri Para Tokoh &amp; Penutup
                  </p>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#8B6914]">
                  Hal. {charactersSpread.leftPageNumber}
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#141311]/10 pt-2.5 font-mono text-[10px] text-[#57534E]">
          <span>Klik baris untuk membuka</span>
          <span>iv</span>
        </div>
      </div>
    );
  }

  // SCENE SPREAD
  if (spread.kind === 'scene' && spread.scene && spread.act) {
    const { scene, act } = spread;

    if (side === 'left') {
      return (
        <div className="flex h-full flex-col justify-between p-6 lg:p-8">
          <div className="flex items-center justify-between gap-2 border-b border-[#141311]/10 pb-2.5">
            <span className="truncate font-mono text-[10px] tracking-[0.14em] uppercase text-[#57534E]">
              {act.roman} · {act.title}
            </span>
            <span
              className={`shrink-0 font-mono text-[10px] ${
                act.isContinuation ? 'text-[#1E3A5F]' : 'text-[#8B6914]'
              }`}
            >
              {act.isContinuation ? 'Lanjutan Kisah' : 'Naskah Asli'}
            </span>
          </div>

          {/* Unobstructed 3D Artwork Frame — zero text overlays */}
          <div className="my-auto flex flex-col gap-3 py-3">
            <div className="overflow-hidden rounded-lg border border-[#141311]/12 bg-[#171614] shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={scene.visual.src}
                  alt={scene.visual.alt}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: scene.visual.objectPosition ?? 'center center' }}
                  className={`h-full w-full object-cover ${scene.visual.scale ?? ''}`}
                />
              </div>
            </div>

            <div className="flex items-start justify-between gap-3">
              <p className="font-display text-[12px] italic leading-snug text-[#57534E]">
                {scene.visual.caption}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpandScene(scene);
                }}
                aria-label={`Perbesar ilustrasi ${scene.label}`}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-[#141311]/15 bg-[#FAF9F6] px-2.5 text-[11px] font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Perbesar</span>
              </button>
            </div>

            {scene.visual.highlightBubbles.length > 0 && (
              <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {scene.visual.highlightBubbles.slice(0, 2).map((bubble, idx) => (
                  <div
                    key={`${bubble.speaker}-${idx}`}
                    className="rounded-lg border border-[#141311]/8 bg-[#F1EFE9]/80 px-3 py-2"
                  >
                    <p className="font-mono text-[9.5px] font-semibold tracking-wider text-[#1E3A5F]">
                      {bubble.speaker}
                    </p>
                    <p className="mt-0.5 line-clamp-3 font-display text-[11.5px] italic leading-snug text-[#141311]">
                      “{bubble.text}”
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#141311]/10 pt-2.5 font-mono text-[10px] text-[#57534E] tabular-nums">
            <span>{spread.leftPageNumber}</span>
            <span>
              {scene.label} · {scene.number} / {totalScenes}
            </span>
          </div>
        </div>
      );
    }

    // Right page: Verbatim script dialogue
    return (
      <div className="flex h-full flex-col justify-between p-6 lg:p-8">
        <div className="flex items-center justify-between gap-2 border-b border-[#141311]/10 pb-2.5">
          <span className="truncate font-mono text-[10px] tracking-[0.12em] uppercase text-[#57534E]">
            {scene.setting}
          </span>
          <span className="shrink-0 font-mono text-[10px] font-medium text-[#1E3A5F]">
            {scene.label}
          </span>
        </div>

        <div className="my-3 flex flex-1 flex-col overflow-hidden">
          {spread.isFirstSceneOfAct && (
            <div className="mb-2.5 flex items-center gap-2">
              <span className="rounded bg-[#1E3A5F] px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-wider text-[#FAF9F6]">
                {act.roman}
              </span>
              <span className="truncate font-display text-xs font-medium text-[#8B6914]">
                {act.title}
              </span>
            </div>
          )}

          <h3 className="font-display text-xl font-semibold leading-tight text-[#141311] lg:text-2xl">
            {scene.title}
          </h3>
          <div className="mt-2 h-[1.5px] w-10 bg-[#8B6914]/70" />

          <div className="mt-2.5 flex-1 space-y-2.5 overflow-y-auto pr-2 pb-4 book-scroll">
            {scene.entries.map((entry, idx) => {
              if (entry.type === 'narration') {
                const isEnd = entry.text.includes('TAMAT') || entry.text.includes('BERSAMBUNG');
                return (
                  <p
                    key={idx}
                    className={
                      isEnd
                        ? 'border-t border-[#141311]/15 pt-3 text-center font-display text-sm font-semibold tracking-[0.2em] text-[#8B6914]'
                        : 'text-[12.5px] italic leading-relaxed text-[#57534E]'
                    }
                  >
                    {entry.text}
                  </p>
                );
              }
              return (
                <div
                  key={idx}
                  className="border-t border-[#141311]/8 pt-2 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="font-mono text-[10px] font-semibold tracking-wide text-[#1E3A5F]">
                      {entry.speaker}
                    </span>
                    {entry.stageDirection && (
                      <span className="text-[10.5px] italic text-[#57534E]">
                        ({entry.stageDirection})
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[13px] leading-[1.52] text-[#141311]">
                    {entry.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#141311]/10 pt-2.5 font-mono text-[10px] text-[#57534E] tabular-nums">
          <span>Ratu yang Tidak Bertahta</span>
          <span>{spread.rightPageNumber}</span>
        </div>
      </div>
    );
  }

  // CHARACTERS & ENDNOTE SPREAD
  if (spread.kind === 'characters') {
    if (side === 'left') {
      return (
        <div className="flex h-full flex-col justify-between p-6 lg:p-8">
          <div className="flex items-center justify-between border-b border-[#141311]/10 pb-2.5">
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#57534E]">
              Lampiran · Para Tokoh
            </span>
            <span className="font-mono text-[10px] text-[#8B6914]">Edisi 3D</span>
          </div>

          <div className="my-3 grid flex-1 grid-cols-2 gap-3 overflow-y-auto pr-1 book-scroll">
            {characters.slice(0, 6).map((char) => (
              <div
                key={char.name}
                className="flex flex-col overflow-hidden rounded-lg border border-[#141311]/10 bg-[#FAF9F6]"
              >
                {char.image && (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#171614]">
                    <img
                      src={char.image}
                      alt={`Potret 3D ${char.name}`}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: char.objectPosition ?? 'center top' }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-2.5">
                  <p className="font-display text-xs font-semibold text-[#141311]">{char.name}</p>
                  <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-[#57534E]">
                    {char.role}
                  </p>
                  {onFilterCharacter && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onFilterCharacter(char.name.replace(/\s*\(.*\)/, '').toUpperCase());
                      }}
                      className="mt-auto pt-1.5 text-left font-mono text-[9.5px] text-[#1E3A5F] hover:underline"
                    >
                      Lihat dialog →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[#141311]/10 pt-2.5 font-mono text-[10px] text-[#57534E] tabular-nums">
            <span>{spread.leftPageNumber}</span>
            <span>Tokoh Utama</span>
          </div>
        </div>
      );
    }

    return (
      <div className="flex h-full flex-col justify-between p-8 lg:p-10">
        <div className="flex items-center justify-end border-b border-[#141311]/10 pb-2.5">
          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#8B6914]">
            Penutup Buku
          </span>
        </div>

        <div className="my-auto py-4">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E3A5F]">
            Pesan Terakhir
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#141311]">
            Tiga Kampung, Satu Pelita
          </h3>
          <div className="mt-3 h-[2px] w-12 bg-[#8B6914]" />

          <blockquote className="mt-5 font-display text-base italic leading-relaxed text-[#141311]">
            “Harta paling tenang bukanlah istana yang tinggi, Ngger, melainkan pulang dengan hati
            ringan dan meninggalkan setiap kampung lebih terang daripada saat kita datang.”
          </blockquote>
          <p className="mt-2 font-mono text-[10.5px] text-[#57534E]">
            Semar · Babak IX, Adegan 24
          </p>

          <p className="mt-5 text-[13px] leading-relaxed text-[#57534E]">
            Terima kasih telah membaca seluruh sembilan babak dan dua puluh empat adegan
            <strong className="font-medium text-[#141311]"> Ratu yang Tidak Bertahta</strong>.
            Anda dapat menyimpan salinan PDF lengkap untuk dibaca ulang kapan saja atau kembali ke
            sampul depan.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onExportPdf}
              disabled={isExportingPdf}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-4 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#152B48] disabled:opacity-60 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isExportingPdf ? 'Menyiapkan PDF…' : 'Unduh Buku PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpToSpread(0)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#141311]/15 bg-[#FAF9F6] px-4 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] whitespace-nowrap"
            >
              <span>Kembali ke Sampul</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#141311]/10 pt-2.5 font-mono text-[10px] text-[#57534E] tabular-nums">
          <span>Edisi Komik 3D</span>
          <span>{spread.rightPageNumber}</span>
        </div>
      </div>
    );
  }

  return null;
}
