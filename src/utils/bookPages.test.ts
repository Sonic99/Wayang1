import test from 'node:test';
import assert from 'node:assert/strict';
import { PLAY_ACTS } from '../data/scriptData.ts';
import {
  buildBookSpreads,
  clampSpreadIndex,
  computeBookProgress,
  getSpreadIndexByAct,
  getSpreadIndexByScene,
} from './bookPages.ts';

test('buildBookSpreads includes front cover, title, toc, all 24 scenes, characters, and back cover', () => {
  const spreads = buildBookSpreads(PLAY_ACTS);

  assert.equal(spreads[0].kind, 'front-cover');
  assert.equal(spreads[1].kind, 'title');
  assert.equal(spreads[2].kind, 'toc');
  assert.equal(spreads[spreads.length - 2].kind, 'characters');
  assert.equal(spreads[spreads.length - 1].kind, 'back-cover');

  const sceneSpreads = spreads.filter((s) => s.kind === 'scene');
  assert.equal(sceneSpreads.length, 24);
  assert.equal(spreads.length, 29);

  // Verify sequential continuous indices and sequential page numbering
  spreads.forEach((spread, idx) => {
    assert.equal(spread.index, idx);
  });
  assert.equal(sceneSpreads[0].leftPageNumber, 1);
  assert.equal(sceneSpreads[0].rightPageNumber, 2);
  assert.equal(sceneSpreads[23].leftPageNumber, 47);
  assert.equal(sceneSpreads[23].rightPageNumber, 48);
});

test('getSpreadIndexByScene and getSpreadIndexByAct locate exact spreads', () => {
  const spreads = buildBookSpreads(PLAY_ACTS);

  assert.equal(getSpreadIndexByScene(spreads, 1), 3);
  assert.equal(getSpreadIndexByScene(spreads, 12), 14);
  assert.equal(getSpreadIndexByScene(spreads, 19), 21);
  assert.equal(getSpreadIndexByScene(spreads, 24), 26);
  assert.equal(getSpreadIndexByScene(spreads, 999), 0);

  assert.equal(getSpreadIndexByAct(spreads, 'babak-1'), 3);
  assert.equal(getSpreadIndexByAct(spreads, 'babak-6'), 15);
  assert.equal(getSpreadIndexByAct(spreads, 'babak-8'), 21);
  assert.equal(getSpreadIndexByAct(spreads, 'unknown-act'), 0);
});

test('isFirstSceneOfAct marks exactly 9 act opening spreads', () => {
  const spreads = buildBookSpreads(PLAY_ACTS);
  const actOpeners = spreads.filter((s) => s.isFirstSceneOfAct);

  assert.equal(actOpeners.length, 9);
  assert.deepEqual(
    actOpeners.map((s) => s.scene?.number),
    [1, 4, 7, 8, 10, 13, 16, 19, 22]
  );
});

test('clampSpreadIndex and computeBookProgress stay within safe bounds', () => {
  assert.equal(clampSpreadIndex(-5, 29), 0);
  assert.equal(clampSpreadIndex(10, 29), 10);
  assert.equal(clampSpreadIndex(99, 29), 28);
  assert.equal(clampSpreadIndex(3, 0), 0);

  assert.equal(computeBookProgress(0, 29), 0);
  assert.equal(computeBookProgress(14, 29), 50);
  assert.equal(computeBookProgress(28, 29), 100);
});
