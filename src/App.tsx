import { useEffect, useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  CHARACTER_PROFILES,
  COVER_IMAGE,
  PLAY_ACTS,
  type Scene,
} from './data/scriptData';
import { InteractiveFlipBook } from './components/InteractiveFlipBook';
import { CharacterGuide } from './components/CharacterGuide';
import { ScriptArchive } from './components/ScriptArchive';
import { LightboxModal } from './components/LightboxModal';
import {
  buildBookSpreads,
  clampSpreadIndex,
  getSpreadIndexByScene,
} from './utils/bookPages';

const COVER_LIGHTBOX_SCENE: Scene = {
  number: 0,
  label: 'SAMPUL BUKU KOMIK 3D',
  title: 'Ratu yang Tidak Bertahta',
  setting: 'Kisah Punokawan yang Adil dan Bersahaja',
  visual: {
    kind: 'image',
    src: COVER_IMAGE,
    alt: 'Sampul buku komik 3D Kisah Punokawan yang Adil dan Bersahaja menampilkan Semar memegang pelita kecil, Gareng membawa catatan, Petruk bercaping, dan Bagong membagi ketela serta padi di bawah pohon beringin saat fajar',
    caption: 'Sampul Depan · Edisi Buku Komik 3D Lengkap',
    highlightBubbles: [],
  },
  entries: [],
};

const STORAGE_SPREAD_KEY = 'ratu_tidak_bertahta_book_spread';

function readInitialSpread(totalSpreads: number): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_SPREAD_KEY);
    if (raw === null) return 0;
    const parsed = Number(raw);
    if (Number.isInteger(parsed)) {
      return clampSpreadIndex(parsed, totalSpreads);
    }
  } catch {
    // ignore storage errors
  }
  return 0;
}

export default function App() {
  const spreads = useMemo(() => buildBookSpreads(PLAY_ACTS), []);
  const [spreadIndex, setSpreadIndex] = useState<number>(() =>
    readInitialSpread(spreads.length)
  );
  const [lightboxScene, setLightboxScene] = useState<Scene | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('SEMUA');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SPREAD_KEY, String(spreadIndex));
    } catch {
      // ignore storage errors
    }
  }, [spreadIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToComicScene = (sceneNumber: number) => {
    const targetSpread = getSpreadIndexByScene(spreads, sceneNumber);
    setSpreadIndex(targetSpread);
    scrollToSection('buku-interaktif');
  };

  const handleFilterScriptByCharacter = (speakerKey: string) => {
    setSelectedSpeaker(speakerKey);
    setSearchQuery('');
    scrollToSection('naskah-asli');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141311]">
      {/* Compact 3-Zone Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#141311]/10 bg-[#FAF9F6]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:px-10">
          <a
            href="#buku-interaktif"
            onClick={(e) => {
              e.preventDefault();
              setSpreadIndex(0);
              scrollToSection('buku-interaktif');
            }}
            className="truncate font-display text-[15px] font-semibold tracking-tight text-[#141311] sm:text-lg whitespace-nowrap"
          >
            Ratu yang Tidak Bertahta
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
            <a
              href="#buku-interaktif"
              className="text-sm font-medium text-[#57534E] underline-offset-4 transition-colors hover:text-[#141311] hover:underline whitespace-nowrap shrink-0"
            >
              Buku Interaktif
            </a>
            <a
              href="#tokoh"
              className="text-sm font-medium text-[#57534E] underline-offset-4 transition-colors hover:text-[#141311] hover:underline whitespace-nowrap shrink-0"
            >
              Tokoh
            </a>
            <a
              href="#naskah-asli"
              className="text-sm font-medium text-[#57534E] underline-offset-4 transition-colors hover:text-[#141311] hover:underline whitespace-nowrap shrink-0"
            >
              Naskah Lengkap
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setSpreadIndex(spreadIndex === 0 ? 1 : 0);
              scrollToSection('buku-interaktif');
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#141311] px-3 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#1E3A5F] sm:gap-2 sm:px-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{spreadIndex === 0 ? 'Buka Buku' : 'Sampul'}</span>
          </button>
        </div>
      </header>

      <main>
        {/* Centerpiece: Complete Interactive 3D Flipbook PDF Edition */}
        <InteractiveFlipBook
          acts={PLAY_ACTS}
          coverImage={COVER_IMAGE}
          coverAlt={COVER_LIGHTBOX_SCENE.visual.alt}
          characters={CHARACTER_PROFILES}
          spreadIndex={spreadIndex}
          onSpreadChange={setSpreadIndex}
          onExpandScene={setLightboxScene}
          onExpandCover={() => setLightboxScene(COVER_LIGHTBOX_SCENE)}
          onFilterCharacter={handleFilterScriptByCharacter}
        />

        {/* Character Profiles */}
        <CharacterGuide
          characters={CHARACTER_PROFILES}
          onFilterScriptByCharacter={handleFilterScriptByCharacter}
        />

        {/* Complete Verbatim Original Script */}
        <ScriptArchive
          acts={PLAY_ACTS}
          searchQuery={searchQuery}
          selectedSpeaker={selectedSpeaker}
          onSearchChange={setSearchQuery}
          onSpeakerChange={setSelectedSpeaker}
          onJumpToComicScene={handleJumpToComicScene}
        />
      </main>

      <footer className="border-t border-[#141311]/10 bg-[#F1EFE9]/50 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="font-display text-base font-semibold text-[#141311]">
              Ratu yang Tidak Bertahta
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Edisi Buku Komik 3D PDF Interaktif · Lima Babak Naskah Asli &amp; Empat Babak
              Lanjutan Kisah.
            </p>
          </div>
          <a
            href="#buku-interaktif"
            className="text-xs font-medium text-[#1E3A5F] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            Kembali ke atas
          </a>
        </div>
      </footer>

      <LightboxModal scene={lightboxScene} onClose={() => setLightboxScene(null)} />
    </div>
  );
}
