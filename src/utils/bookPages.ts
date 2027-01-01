import type { Act, Scene } from '../data/scriptData';

export type BookSpreadKind =
  | 'front-cover'
  | 'title'
  | 'toc'
  | 'scene'
  | 'characters'
  | 'back-cover';

export interface BookSpread {
  index: number;
  id: string;
  kind: BookSpreadKind;
  label: string;
  pageNumbersLabel: string;
  leftPageNumber?: number;
  rightPageNumber?: number;
  act?: Act;
  scene?: Scene;
  isFirstSceneOfAct?: boolean;
}

export function buildBookSpreads(acts: Act[]): BookSpread[] {
  const spreads: BookSpread[] = [];

  spreads.push({
    index: spreads.length,
    id: 'front-cover',
    kind: 'front-cover',
    label: 'Sampul Depan',
    pageNumbersLabel: 'Sampul',
  });

  spreads.push({
    index: spreads.length,
    id: 'title-page',
    kind: 'title',
    label: 'Halaman Judul',
    pageNumbersLabel: 'i – ii',
  });

  spreads.push({
    index: spreads.length,
    id: 'table-of-contents',
    kind: 'toc',
    label: 'Daftar Isi',
    pageNumbersLabel: 'iii – iv',
  });

  let numberedPage = 1;
  for (const act of acts) {
    act.scenes.forEach((scene, sceneIdx) => {
      const leftPage = numberedPage;
      const rightPage = numberedPage + 1;
      numberedPage += 2;

      spreads.push({
        index: spreads.length,
        id: `scene-${scene.number}`,
        kind: 'scene',
        label: `Adegan ${scene.number}`,
        pageNumbersLabel: `${leftPage} – ${rightPage}`,
        leftPageNumber: leftPage,
        rightPageNumber: rightPage,
        act,
        scene,
        isFirstSceneOfAct: sceneIdx === 0,
      });
    });
  }

  spreads.push({
    index: spreads.length,
    id: 'characters-endnote',
    kind: 'characters',
    label: 'Para Tokoh',
    pageNumbersLabel: `${numberedPage} – ${numberedPage + 1}`,
    leftPageNumber: numberedPage,
    rightPageNumber: numberedPage + 1,
  });

  spreads.push({
    index: spreads.length,
    id: 'back-cover',
    kind: 'back-cover',
    label: 'Sampul Belakang',
    pageNumbersLabel: 'Penutup',
  });

  return spreads;
}

export function getSpreadIndexByScene(spreads: BookSpread[], sceneNumber: number): number {
  const found = spreads.find((s) => s.kind === 'scene' && s.scene?.number === sceneNumber);
  return found ? found.index : 0;
}

export function getSpreadIndexByAct(spreads: BookSpread[], actId: string): number {
  const found = spreads.find(
    (s) => s.kind === 'scene' && s.act?.id === actId && s.isFirstSceneOfAct
  );
  return found ? found.index : 0;
}

export function clampSpreadIndex(index: number, totalSpreads: number): number {
  if (totalSpreads <= 0) return 0;
  return Math.max(0, Math.min(index, totalSpreads - 1));
}

export function computeBookProgress(spreadIndex: number, totalSpreads: number): number {
  if (totalSpreads <= 1) return 100;
  const clamped = clampSpreadIndex(spreadIndex, totalSpreads);
  return Math.round((clamped / (totalSpreads - 1)) * 100);
}
