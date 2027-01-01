import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Home,
  LayoutGrid,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Act, CharacterProfile, Scene } from '../data/scriptData';
import {
  buildBookSpreads,
  clampSpreadIndex,
  computeBookProgress,
  getSpreadIndexByAct,
} from '../utils/bookPages';
import { playPaperTurnSound } from '../utils/pageTurnSound';
import { exportBookToPdf, type PdfExportProgress } from '../utils/pdfExporter';
import { BookPageContent } from './BookPageContent';

interface InteractiveFlipBookProps {
  acts: Act[];
  coverImage: string;
  coverAlt: string;
  characters: CharacterProfile[];
  spreadIndex: number;
  onSpreadChange: (index: number) => void;
  onExpandScene: (scene: Scene) => void;
  onExpandCover: () => void;
  onFilterCharacter: (speakerKey: string) => void;
}

interface FlipState {
  from: number;
  to: number;
  direction: 'forward' | 'backward';
  is3DFlip: boolean;
}

const FLIP_DURATION_MS = 680;
const SLIDE_DURATION_MS = 360;

export function InteractiveFlipBook({
  acts,
  coverImage,
  coverAlt,
  characters,
  spreadIndex,
  onSpreadChange,
  onExpandScene,
  onExpandCover,
  onFilterCharacter,
}: InteractiveFlipBookProps) {
  const spreads = useMemo(() => buildBookSpreads(acts), [acts]);
  const totalScenes = useMemo(
    () => acts.reduce((acc, act) => acc + act.scenes.length, 0),
    [acts]
  );

  const safeIndex = clampSpreadIndex(spreadIndex, spreads.length);
  const currentSpread = spreads[safeIndex];

  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [showThumbnails, setShowThumbnails] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [coverTilt, setCoverTilt] = useState({ rx: 0, ry: 0 });
  const [pdfProgress, setPdfProgress] = useState<PdfExportProgress | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const flipTimerRef = useRef<number | null>(null);
  const bookStageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const clearFlipTimer = () => {
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
  };

  useEffect(() => () => clearFlipTimer(), []);

  // Scroll active thumbnail into view when filmstrip is open
  useEffect(() => {
    if (!showThumbnails || !thumbStripRef.current) return;
    const activeBtn = thumbStripRef.current.querySelector<HTMLElement>(
      `[data-thumb-index="${safeIndex}"]`
    );
    activeBtn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [safeIndex, showThumbnails]);

  // Listen to native fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const goToSpread = useCallback(
    (targetRaw: number) => {
      const target = clampSpreadIndex(targetRaw, spreads.length);
      if (target === safeIndex) return;

      const direction: 'forward' | 'backward' = target > safeIndex ? 'forward' : 'backward';
      const fromSpread = spreads[safeIndex];
      const toSpread = spreads[target];
      const fromIsClosed = fromSpread.kind === 'front-cover' || fromSpread.kind === 'back-cover';
      const toIsClosed = toSpread.kind === 'front-cover' || toSpread.kind === 'back-cover';
      const is3DFlip = !fromIsClosed && !toIsClosed;

      if (soundEnabled) {
        playPaperTurnSound();
      }

      clearFlipTimer();
      setFlipState({ from: safeIndex, to: target, direction, is3DFlip });

      const duration = is3DFlip ? FLIP_DURATION_MS : SLIDE_DURATION_MS;
      flipTimerRef.current = window.setTimeout(() => {
        onSpreadChange(target);
        setFlipState(null);
        flipTimerRef.current = null;
      }, duration);
    },
    [onSpreadChange, safeIndex, soundEnabled, spreads]
  );

  // Instant jump when parent requests a specific spread (e.g. from ScriptArchive)
  const displayIndex = flipState && !flipState.is3DFlip ? flipState.to : safeIndex;
  const activeDisplaySpread = spreads[displayIndex];
  const canGoPrev = safeIndex > 0 && !flipState;
  const canGoNext = safeIndex < spreads.length - 1 && !flipState;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('dialog[open]')) return;

      if (event.key === 'ArrowRight' && safeIndex < spreads.length - 1) {
        event.preventDefault();
        goToSpread(safeIndex + 1);
      } else if (event.key === 'ArrowLeft' && safeIndex > 0) {
        event.preventDefault();
        goToSpread(safeIndex - 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToSpread(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToSpread(spreads.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSpread, safeIndex, spreads.length]);

  const handleToggleFullscreen = async () => {
    const el = bookStageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fallback: ignore if browser blocks fullscreen in iframe
    }
  };

  const handleExportPdf = async () => {
    if (pdfProgress) return;
    setPdfError(null);
    setPdfProgress({ current: 0, total: totalScenes + 3, status: 'Menyiapkan PDF…' });
    try {
      await exportBookToPdf(acts, coverImage, (progress) => {
        setPdfProgress(progress);
      });
      setPdfProgress(null);
    } catch {
      setPdfProgress(null);
      setPdfError('Gagal membuat file PDF. Silakan coba lagi.');
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0 && safeIndex < spreads.length - 1) {
      goToSpread(safeIndex + 1);
    } else if (delta < 0 && safeIndex > 0) {
      goToSpread(safeIndex - 1);
    }
  };

  const handleCoverMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCoverTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
    });
  };

  const progress = computeBookProgress(displayIndex, spreads.length);
  const tocIndex = 2;

  const isFlippingForward3D = Boolean(flipState?.is3DFlip && flipState.direction === 'forward');
  const isFlippingBackward3D = Boolean(flipState?.is3DFlip && flipState.direction === 'backward');

  // Static page pairs under the animating leaf
  const staticLeftSpread = flipState?.is3DFlip
    ? flipState.direction === 'forward'
      ? spreads[flipState.from]
      : spreads[flipState.to]
    : activeDisplaySpread;

  const staticRightSpread = flipState?.is3DFlip
    ? flipState.direction === 'forward'
      ? spreads[flipState.to]
      : spreads[flipState.from]
    : activeDisplaySpread;

  const turningFrontSpread = flipState?.is3DFlip ? spreads[flipState.from] : null;
  const turningBackSpread = flipState?.is3DFlip ? spreads[flipState.to] : null;

  return (
    <section
      id="buku-interaktif"
      ref={bookStageRef}
      aria-label="Buku Komik 3D Interaktif"
      className={`book-desk relative flex w-full flex-col border-b border-[#141311]/12 ${
        isFullscreen ? 'min-h-screen overflow-y-auto' : ''
      }`}
    >
      {/* Top Interactive Book Toolbar */}
      <div className="border-b border-[#141311]/10 bg-[#FAF9F6]/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-10">
          {/* Left cluster: quick jumps + current page indicator */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => goToSpread(0)}
              disabled={safeIndex === 0}
              aria-label="Ke Sampul Depan"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#141311]/12 bg-[#FAF9F6] px-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sampul</span>
            </button>

            <button
              type="button"
              onClick={() => goToSpread(tocIndex)}
              aria-label="Buka Daftar Isi"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#141311]/12 bg-[#FAF9F6] px-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Daftar Isi</span>
            </button>

            <span className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-[#F1EFE9] px-2.5 py-1.5 font-mono text-[11px] text-[#141311] tabular-nums whitespace-nowrap">
              <span>{activeDisplaySpread.label}</span>
              <span className="text-[#141311]/30">·</span>
              <span className="text-[#57534E]">{activeDisplaySpread.pageNumbersLabel}</span>
            </span>
          </div>

          {/* Right cluster: sound, thumbnails, fullscreen, download PDF */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Matikan suara halaman' : 'Nyalakan suara halaman'}
              aria-label={soundEnabled ? 'Matikan suara halaman' : 'Nyalakan suara halaman'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                soundEnabled
                  ? 'border-[#1E3A5F]/40 bg-[#E9EFF7] text-[#1E3A5F]'
                  : 'border-[#141311]/12 bg-[#FAF9F6] text-[#57534E] hover:bg-[#F1EFE9] hover:text-[#141311]'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowThumbnails((v) => !v)}
              aria-pressed={showThumbnails}
              aria-label="Daftar Halaman"
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                showThumbnails
                  ? 'border-[#1E3A5F]/40 bg-[#E9EFF7] text-[#1E3A5F]'
                  : 'border-[#141311]/12 bg-[#FAF9F6] text-[#141311] hover:bg-[#F1EFE9]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Halaman</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#141311]/12 bg-[#FAF9F6] text-[#57534E] transition-colors hover:bg-[#F1EFE9] hover:text-[#141311] sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              disabled={Boolean(pdfProgress)}
              data-testid="download-pdf-btn"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-3.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#152B48] disabled:cursor-wait disabled:opacity-80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              {pdfProgress ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span className="tabular-nums">
                    {pdfProgress.current}/{pdfProgress.total}
                  </span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unduh PDF</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Thin reading progress bar along toolbar bottom */}
        <div className="h-[2px] w-full bg-[#141311]/8">
          <div
            className="h-full bg-[#8B6914] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Inline PDF progress/error toast bar when active */}
      {(pdfProgress || pdfError) && (
        <div className="mx-auto mt-3 w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div
            role="status"
            className={`rounded-lg border px-4 py-2 text-xs font-medium ${
              pdfError
                ? 'border-red-300 bg-red-50 text-red-800'
                : 'border-[#1E3A5F]/20 bg-[#FAF9F6] text-[#1E3A5F]'
            }`}
          >
            {pdfError ?? `${pdfProgress?.status} (${pdfProgress?.current} dari ${pdfProgress?.total})`}
          </div>
        </div>
      )}

      {/* Main Book Desk Stage */}
      <div
        className={`relative mx-auto flex w-full max-w-[1260px] flex-1 flex-col items-center justify-center px-4 sm:px-6 lg:px-10 ${
          isFullscreen ? 'py-6' : 'py-5 lg:py-6'
        }`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* CLOSED FRONT COVER VIEW */}
        {activeDisplaySpread.kind === 'front-cover' && (
          <div
            className={`grid w-full max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 ${
              flipState?.direction === 'backward' ? 'animate-slide-prev' : ''
            }`}
          >
            {/* Editorial Title / Book Info */}
            <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#8B6914]">
                  <span className="h-[1px] w-6 bg-[#8B6914]" />
                  <span>Buku Komik 3D Interaktif · {acts.length} Babak</span>
                </div>
                <h1 className="mt-4 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#141311] sm:text-5xl lg:text-[3.6rem]">
                  Ratu yang Tidak Bertahta
                </h1>
                <p className="mt-3 font-display text-xl font-medium text-[#1E3A5F] sm:text-2xl">
                  Kisah Punokawan yang Adil dan Bersahaja
                </p>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#57534E]">
                  Nikmati satu buku utuh lengkap dengan sampul depan, daftar isi interaktif,
                  {` ${totalScenes}`} ilustrasi 3D bersih tanpa teks tumpang tindih, dan animasi
                  membuka halaman halus seperti membaca buku asli.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => goToSpread(1)}
                  data-testid="open-book-btn"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#1E3A5F] px-6 text-sm font-medium text-[#FAF9F6] shadow-md transition-all hover:bg-[#152B48] hover:shadow-lg whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Buku</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSpread(getSpreadIndexByAct(spreads, 'babak-8'))}
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#141311]/18 bg-[#FAF9F6] px-5 text-sm font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                >
                  <span>Baca Babak VIII–IX</span>
                </button>
              </div>

              <blockquote className="max-w-md border-t border-[#141311]/12 pt-5">
                <p className="font-display text-sm italic leading-relaxed text-[#141311]">
                  “Ratu itu tidak memakai mahkota. Ia memakai kesadaran bahwa setiap orang bisa
                  menjaga orang lain.”
                </p>
                <footer className="mt-1.5 font-mono text-[11px] text-[#57534E]">
                  Semar · Babak V, Adegan 12
                </footer>
              </blockquote>
            </div>

            {/* Physical 3D Hardcover Book Front Cover */}
            <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6">
              <div
                className="book-perspective w-full max-w-[390px]"
                onMouseMove={handleCoverMove}
                onMouseLeave={() => setCoverTilt({ rx: 0, ry: 0 })}
              >
                <button
                  type="button"
                  onClick={() => goToSpread(1)}
                  aria-label="Klik sampul untuk membuka buku Ratu yang Tidak Bertahta"
                  style={{
                    transform: `rotateX(${coverTilt.rx}deg) rotateY(${coverTilt.ry}deg)`,
                  }}
                  className="book-shadow book-edge-right group relative block w-full overflow-hidden rounded-l-sm rounded-r-lg border border-[#141311]/20 bg-[#172436] text-left transition-transform duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#171614]">
                    <img
                      src={coverImage}
                      alt={coverAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    {/* Realistic linen binding crease light & shadow only — zero text overlaid */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-7"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(0,0,0,0.42) 0%, rgba(255,255,255,0.14) 24%, rgba(0,0,0,0.22) 52%, rgba(255,255,255,0.06) 72%, rgba(0,0,0,0) 100%)',
                      }}
                    />
                  </div>
                </button>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <span className="font-mono text-[11px] text-[#57534E]">
                  Klik sampul untuk membuka halaman
                </span>
                <button
                  type="button"
                  onClick={onExpandCover}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#1E3A5F] underline-offset-4 hover:underline"
                >
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Perbesar</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CLOSED BACK COVER VIEW */}
        {activeDisplaySpread.kind === 'back-cover' && (
          <div
            className={`flex w-full flex-col items-center ${
              flipState?.direction === 'forward' ? 'animate-slide-next' : ''
            }`}
          >
            <div className="book-shadow book-edge-left book-linen-cover relative flex w-full max-w-[430px] flex-col justify-between rounded-l-lg rounded-r-sm border border-[#8B6914]/40 p-10 text-center text-[#FAF9F6] aspect-[3/4]">
              <div className="pointer-events-none absolute inset-4 border border-[#8B6914]/45" />

              <div className="relative z-10 pt-2">
                <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#D6C086]">
                  Sampul Belakang
                </p>
              </div>

              <div className="relative z-10 my-auto px-2">
                <Sparkles className="mx-auto h-5 w-5 text-[#D6C086]" aria-hidden="true" />
                <blockquote className="mt-5 font-display text-lg italic leading-relaxed text-[#FAF9F6]">
                  “Harta paling tenang bukanlah istana yang tinggi, melainkan pulang dengan hati
                  ringan dan meninggalkan setiap kampung lebih terang daripada saat kita datang.”
                </blockquote>
                <p className="mt-3 font-mono text-[11px] text-[#D6C086]">
                  Semar · Babak IX, Adegan 24
                </p>

                <div className="mx-auto my-6 h-[1px] w-16 bg-[#8B6914]/70" />

                <p className="font-display text-xl font-semibold text-[#FAF9F6]">
                  Ratu yang Tidak Bertahta
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-[#CCC7BC]">
                  {acts.length} Babak · {totalScenes} Adegan · Edisi Komik 3D
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-2.5 pb-2">
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={Boolean(pdfProgress)}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#D6C086] px-4 text-xs font-semibold text-[#141311] transition-colors hover:bg-[#E4D19B] disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{pdfProgress ? 'Menyiapkan PDF…' : 'Unduh Buku PDF Lengkap'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => goToSpread(0)}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#FAF9F6]/25 px-4 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6]/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Baca Ulang dari Sampul</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* OPEN TWO-PAGE INTERACTIVE BOOK SPREAD */}
        {activeDisplaySpread.kind !== 'front-cover' && activeDisplaySpread.kind !== 'back-cover' && (
          <div className="relative flex w-full items-center justify-center gap-3 lg:gap-5">
            {/* Desktop floating Prev arrow beside book */}
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => goToSpread(safeIndex - 1)}
              aria-label="Halaman Sebelumnya"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#141311]/15 bg-[#FAF9F6]/90 text-[#141311] shadow-sm transition-all hover:bg-[#1E3A5F] hover:text-[#FAF9F6] disabled:cursor-not-allowed disabled:opacity-30 lg:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Open Hardcover Book — Desktop 3D Two-Page Flipbook */}
            <div
              className={`book-perspective hidden w-full max-w-[1060px] lg:block ${
                flipState && !flipState.is3DFlip
                  ? flipState.direction === 'forward'
                    ? 'animate-slide-next'
                    : 'animate-slide-prev'
                  : ''
              }`}
            >
              {/* Dark indigo hardcover boards peeking beneath the stacked white pages */}
              <div className="book-shadow relative rounded-2xl bg-[#1A283B] px-[12px] py-[8px]">
                <div className="book-edges-both book-preserve-3d relative grid h-[556px] w-full grid-cols-2 rounded-md bg-[#FBFAF6]">
                  {/* STATIC LEFT PAGE */}
                  <div
                    className="book-paper-left relative h-full overflow-hidden rounded-l-lg border-r border-[#141311]/10"
                    data-testid="book-left-page"
                  >
                    <BookPageContent
                      spread={staticLeftSpread}
                      side="left"
                      acts={acts}
                      spreads={spreads}
                      characters={characters}
                      totalScenes={totalScenes}
                      isExportingPdf={Boolean(pdfProgress)}
                      onJumpToSpread={goToSpread}
                      onExpandScene={onExpandScene}
                      onExportPdf={handleExportPdf}
                      onFilterCharacter={onFilterCharacter}
                    />
                    {/* Invisible outer-left edge click zone to flip backward */}
                    {canGoPrev && (
                      <button
                        type="button"
                        onClick={() => goToSpread(safeIndex - 1)}
                        aria-label="Balik ke halaman sebelumnya"
                        className="group absolute inset-y-0 left-0 w-10 cursor-pointer bg-transparent focus-visible:outline-none"
                      >
                        <span className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-[#141311]/8 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      </button>
                    )}
                  </div>

                  {/* STATIC RIGHT PAGE */}
                  <div
                    className="book-paper-right relative h-full overflow-hidden rounded-r-lg"
                    data-testid="book-right-page"
                  >
                    <BookPageContent
                      spread={staticRightSpread}
                      side="right"
                      acts={acts}
                      spreads={spreads}
                      characters={characters}
                      totalScenes={totalScenes}
                      isExportingPdf={Boolean(pdfProgress)}
                      onJumpToSpread={goToSpread}
                      onExpandScene={onExpandScene}
                      onExportPdf={handleExportPdf}
                      onFilterCharacter={onFilterCharacter}
                    />
                    {/* Invisible outer-right edge click zone to flip forward */}
                    {canGoNext && (
                      <button
                        type="button"
                        onClick={() => goToSpread(safeIndex + 1)}
                        aria-label="Balik ke halaman berikutnya"
                        className="group absolute inset-y-0 right-0 w-10 cursor-pointer bg-transparent focus-visible:outline-none"
                      >
                        <span className="absolute right-0 top-0 h-full w-full bg-gradient-to-l from-[#141311]/8 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      </button>
                    )}
                  </div>

                  {/* Realistic central binding spine crease shadow */}
                  <div
                    aria-hidden="true"
                    className="book-spine-shadow pointer-events-none absolute inset-y-0 left-1/2 z-10 w-10 -translate-x-1/2"
                  />

                  {/* ANIMATING 3D TURNING LEAF — FORWARD */}
                  {isFlippingForward3D && turningFrontSpread && turningBackSpread && (
                    <div
                      aria-hidden="true"
                      className="book-preserve-3d animate-flip-forward pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2"
                    >
                      {/* Front of leaf = current right page */}
                      <div className="book-face book-paper-right absolute inset-0 overflow-hidden rounded-r-lg border-l border-[#141311]/10 shadow-xl">
                        <BookPageContent
                          spread={turningFrontSpread}
                          side="right"
                          acts={acts}
                          spreads={spreads}
                          characters={characters}
                          totalScenes={totalScenes}
                          isExportingPdf={Boolean(pdfProgress)}
                          onJumpToSpread={() => {}}
                          onExpandScene={() => {}}
                          onExportPdf={() => {}}
                        />
                        <div className="animate-flip-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141311]/35 via-transparent to-[#141311]/15" />
                      </div>
                      {/* Back of leaf = next left page */}
                      <div className="book-face-back book-paper-left absolute inset-0 overflow-hidden rounded-l-lg border-r border-[#141311]/10 shadow-xl">
                        <BookPageContent
                          spread={turningBackSpread}
                          side="left"
                          acts={acts}
                          spreads={spreads}
                          characters={characters}
                          totalScenes={totalScenes}
                          isExportingPdf={Boolean(pdfProgress)}
                          onJumpToSpread={() => {}}
                          onExpandScene={() => {}}
                          onExportPdf={() => {}}
                        />
                        <div className="animate-flip-sheen pointer-events-none absolute inset-0 bg-gradient-to-l from-[#141311]/30 via-transparent to-[#141311]/10" />
                      </div>
                    </div>
                  )}

                  {/* ANIMATING 3D TURNING LEAF — BACKWARD */}
                  {isFlippingBackward3D && turningFrontSpread && turningBackSpread && (
                    <div
                      aria-hidden="true"
                      className="book-preserve-3d animate-flip-backward pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2"
                    >
                      {/* Front of leaf = current left page */}
                      <div className="book-face book-paper-left absolute inset-0 overflow-hidden rounded-l-lg border-r border-[#141311]/10 shadow-xl">
                        <BookPageContent
                          spread={turningFrontSpread}
                          side="left"
                          acts={acts}
                          spreads={spreads}
                          characters={characters}
                          totalScenes={totalScenes}
                          isExportingPdf={Boolean(pdfProgress)}
                          onJumpToSpread={() => {}}
                          onExpandScene={() => {}}
                          onExportPdf={() => {}}
                        />
                        <div className="animate-flip-sheen pointer-events-none absolute inset-0 bg-gradient-to-l from-[#141311]/35 via-transparent to-[#141311]/15" />
                      </div>
                      {/* Back of leaf = previous right page */}
                      <div className="book-face-back book-paper-right absolute inset-0 overflow-hidden rounded-r-lg border-l border-[#141311]/10 shadow-xl">
                        <BookPageContent
                          spread={turningBackSpread}
                          side="right"
                          acts={acts}
                          spreads={spreads}
                          characters={characters}
                          totalScenes={totalScenes}
                          isExportingPdf={Boolean(pdfProgress)}
                          onJumpToSpread={() => {}}
                          onExpandScene={() => {}}
                          onExportPdf={() => {}}
                        />
                        <div className="animate-flip-sheen pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141311]/30 via-transparent to-[#141311]/10" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile / Tablet Single-Volume Sliding Reader (< lg) */}
            <div
              className={`book-shadow w-full max-w-2xl overflow-hidden rounded-2xl border border-[#141311]/15 bg-[#FBFAF6] lg:hidden ${
                flipState
                  ? flipState.direction === 'forward'
                    ? 'animate-slide-next'
                    : 'animate-slide-prev'
                  : ''
              }`}
            >
              <div className="divide-y divide-[#141311]/10">
                <div className="book-paper">
                  <BookPageContent
                    spread={activeDisplaySpread}
                    side="left"
                    acts={acts}
                    spreads={spreads}
                    characters={characters}
                    totalScenes={totalScenes}
                    isExportingPdf={Boolean(pdfProgress)}
                    onJumpToSpread={goToSpread}
                    onExpandScene={onExpandScene}
                    onExportPdf={handleExportPdf}
                    onFilterCharacter={onFilterCharacter}
                  />
                </div>
                <div className="book-paper">
                  <BookPageContent
                    spread={activeDisplaySpread}
                    side="right"
                    acts={acts}
                    spreads={spreads}
                    characters={characters}
                    totalScenes={totalScenes}
                    isExportingPdf={Boolean(pdfProgress)}
                    onJumpToSpread={goToSpread}
                    onExpandScene={onExpandScene}
                    onExportPdf={handleExportPdf}
                    onFilterCharacter={onFilterCharacter}
                  />
                </div>
              </div>
            </div>

            {/* Desktop floating Next arrow beside book */}
            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => goToSpread(safeIndex + 1)}
              aria-label="Halaman Berikutnya"
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#141311]/15 bg-[#FAF9F6]/90 text-[#141311] shadow-sm transition-all hover:bg-[#1E3A5F] hover:text-[#FAF9F6] disabled:cursor-not-allowed disabled:opacity-30 lg:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Bottom Scrubber & Act Navigation Dock */}
        <div className="mt-5 w-full max-w-[1060px] rounded-xl border border-[#141311]/12 bg-[#FAF9F6]/90 p-3 shadow-sm backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={() => goToSpread(safeIndex - 1)}
              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-[#141311]/15 bg-[#FAF9F6] px-2.5 text-xs font-medium text-[#141311] transition-colors hover:bg-[#F1EFE9] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <div className="flex flex-1 items-center gap-2 px-1 sm:gap-3">
              <span className="hidden font-mono text-[10.5px] text-[#57534E] tabular-nums sm:inline whitespace-nowrap">
                {displayIndex + 1} / {spreads.length}
              </span>
              <input
                type="range"
                min={0}
                max={spreads.length - 1}
                value={displayIndex}
                onChange={(e) => goToSpread(Number(e.target.value))}
                aria-label="Geser halaman buku"
                className="h-1.5 flex-1 cursor-pointer accent-[#1E3A5F]"
              />
              <span className="font-mono text-[10.5px] text-[#8B6914] tabular-nums whitespace-nowrap">
                {progress}%
              </span>
            </div>

            <button
              type="button"
              disabled={!canGoNext}
              onClick={() => goToSpread(safeIndex + 1)}
              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#141311] px-2.5 text-xs font-medium text-[#FAF9F6] transition-colors hover:bg-[#1E3A5F] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Berikutnya</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Chapter quick-jump row (Babak I–IX) — cleanly on ONE row across desktop and mobile */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1 border-t border-[#141311]/8 pt-2.5 sm:gap-1.5">
            {acts.map((act) => {
              const targetIdx = getSpreadIndexByAct(spreads, act.id);
              const isActActive = activeDisplaySpread.act?.id === act.id;
              const shortRoman = act.roman.replace(/^BABAK\s+/i, '');
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => goToSpread(targetIdx)}
                  title={`${act.roman}: ${act.title}`}
                  className={`inline-flex h-7 items-center gap-1 rounded-md px-2 font-mono text-[10px] transition-colors sm:px-3 sm:text-[10.5px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                    isActActive
                      ? 'bg-[#1E3A5F] font-medium text-[#FAF9F6]'
                      : act.isContinuation
                        ? 'bg-[#E9EEF5] text-[#1E3A5F] hover:bg-[#D5E0EE]'
                        : 'bg-[#F1EFE9] text-[#57534E] hover:bg-[#E4E0D5] hover:text-[#141311]'
                  }`}
                >
                  <span className="hidden sm:inline">Babak</span>
                  <span>{shortRoman}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Collapsible Visual Page Thumbnail Filmstrip */}
        {showThumbnails && (
          <div className="mt-4 w-full max-w-[1060px] rounded-xl border border-[#141311]/12 bg-[#FAF9F6] p-3 shadow-sm">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="font-mono text-[10.5px] tracking-wide uppercase text-[#57534E]">
                Daftar Slide · {spreads.length} Halaman Buku
              </span>
              <span className="font-mono text-[10px] text-[#57534E]">
                Geser atau gunakan tombol panah ← →
              </span>
            </div>
            <div
              ref={thumbStripRef}
              className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1"
            >
              {spreads.map((sp) => {
                const isActive = sp.index === displayIndex;
                const thumbSrc =
                  sp.kind === 'front-cover'
                    ? coverImage
                    : sp.kind === 'scene'
                      ? sp.scene?.visual.src
                      : undefined;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    data-thumb-index={sp.index}
                    onClick={() => goToSpread(sp.index)}
                    className={`flex w-24 shrink-0 flex-col overflow-hidden rounded-lg border text-left transition-all ${
                      isActive
                        ? 'border-[#1E3A5F] ring-2 ring-[#1E3A5F]/25'
                        : 'border-[#141311]/12 hover:border-[#141311]/35'
                    }`}
                  >
                    <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#172436]">
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt={sp.label}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="px-1.5 text-center font-display text-[10px] font-medium text-[#D6C086]">
                          {sp.label}
                        </span>
                      )}
                    </div>
                    <span
                      className={`truncate px-1.5 py-1 font-mono text-[9.5px] ${
                        isActive ? 'bg-[#1E3A5F] text-[#FAF9F6]' : 'bg-[#F1EFE9] text-[#57534E]'
                      }`}
                    >
                      {sp.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
