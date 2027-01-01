import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  CHARACTER_PROFILES,
  COVER_IMAGE,
  PLAY_ACTS,
  type Scene,
} from './data/scriptData';
import { ComicReader } from './components/ComicReader';
import { CharacterGuide } from './components/CharacterGuide';
import { ScriptArchive } from './components/ScriptArchive';
import { LightboxModal } from './components/LightboxModal';

const STORAGE_SCENE_KEY = 'ratu_tidak_bertahta_scene';
const STORAGE_BUBBLES_KEY = 'ratu_tidak_bertahta_bubbles';

function readInitialScene(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_SCENE_KEY);
    const parsed = Number(raw);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 12) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return 1;
}

function readInitialBubbles(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_BUBBLES_KEY);
    if (raw === 'false') return false;
  } catch {
    // ignore storage errors
  }
  return true;
}

export default function App() {
  const [activeSceneNumber, setActiveSceneNumber] = useState<number>(readInitialScene);
  const [showBubbles, setShowBubbles] = useState<boolean>(readInitialBubbles);
  const [lightboxScene, setLightboxScene] = useState<Scene | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('SEMUA');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SCENE_KEY, String(activeSceneNumber));
    } catch {
      // ignore storage errors
    }
  }, [activeSceneNumber]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BUBBLES_KEY, String(showBubbles));
    } catch {
      // ignore storage errors
    }
  }, [showBubbles]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToComicScene = (sceneNumber: number) => {
    setActiveSceneNumber(sceneNumber);
    scrollToSection('komik-3d');
  };

  const handleFilterScriptByCharacter = (speakerKey: string) => {
    setSelectedSpeaker(speakerKey);
    setSearchQuery('');
    scrollToSection('naskah-asli');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141311]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#141311]/10 bg-[#FAF9F6]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:px-10">
          <a
            href="#sampul"
            className="truncate font-display text-[15px] font-semibold tracking-tight text-[#141311] sm:text-lg whitespace-nowrap"
          >
            Ratu yang Tidak Bertahta
          </a>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
            <a
              href="#sampul"
              className="text-sm font-medium text-[#57534E] underline-offset-4 transition-colors hover:text-[#141311] hover:underline whitespace-nowrap shrink-0"
            >
              Sampul
            </a>
            <a
              href="#komik-3d"
              className="text-sm font-medium text-[#57534E] underline-offset-4 transition-colors hover:text-[#141311] hover:underline whitespace-nowrap shrink-0"
            >
              Komik 3D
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
              Naskah Asli
            </a>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('komik-3d')}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#141311] px-3 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#1E3A5F] sm:gap-2 sm:px-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Baca Komik</span>
          </button>
        </div>
      </header>

      <main>
        {/* Hero / Cover Spread */}
        <section id="sampul" className="mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <p className="font-mono text-xs tracking-wide text-[#57534E]">
                  Komik 3D · 5 Babak · 12 Adegan · Naskah Asli
                </p>
                <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#141311] sm:text-5xl lg:text-[3.5rem]">
                  Ratu yang Tidak Bertahta
                </h1>
                <p className="mt-5 max-w-md text-base leading-relaxed text-[#57534E]">
                  Kisah Semar, Gareng, Petruk, dan Bagong di Karang Tirta—disajikan dalam panel
                  komik 3D interaktif dan disesuaikan penuh dengan dialog naskah asli.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => handleJumpToComicScene(1)}
                    className="inline-flex h-11 items-center rounded-lg bg-[#1E3A5F] px-6 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#152B48] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                  >
                    Mulai dari Babak I
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('naskah-asli')}
                    className="text-sm font-medium text-[#141311] underline underline-offset-4 transition-colors hover:text-[#1E3A5F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                  >
                    Baca Naskah Lengkap
                  </button>
                </div>
              </div>

              <div className="border-t border-[#141311]/10 pt-5">
                <p className="text-sm italic leading-relaxed text-[#141311]">
                  “Ratu itu tidak memakai mahkota. Ia memakai kesadaran bahwa setiap orang bisa
                  menjaga orang lain.”
                </p>
                <p className="mt-2 font-mono text-xs text-[#57534E]">
                  Semar · Babak V, Adegan 12
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl bg-[#171614] shadow-[0_24px_60px_-22px_rgba(20,19,17,0.42)] lg:min-h-[420px]">
                <img
                  src={COVER_IMAGE}
                  alt="Ilustrasi sampul 3D Ratu yang Tidak Bertahta menampilkan Semar, Gareng, Petruk, dan Bagong di tepi sungai saat senja"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 3D Comic Reader */}
        <ComicReader
          acts={PLAY_ACTS}
          activeSceneNumber={activeSceneNumber}
          showBubbles={showBubbles}
          onSelectScene={setActiveSceneNumber}
          onToggleBubbles={() => setShowBubbles((prev) => !prev)}
          onExpandScene={setLightboxScene}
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
              Edisi Komik 3D Interaktif · Lima Babak &amp; Dua Belas Adegan sesuai naskah asli.
            </p>
          </div>
          <a
            href="#sampul"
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
