import test from 'node:test';
import assert from 'node:assert/strict';
import { PLAY_ACTS } from '../data/scriptData';
import {
  computeReadingProgress,
  countDialoguesBySpeaker,
  filterScriptEntries,
  getAdjacentScene,
  getAllScenes,
  getUniqueSpeakers,
} from './scriptHelpers';

test('contains 5 original acts and 2 continuation acts totaling 18 scenes in order', () => {
  assert.equal(PLAY_ACTS.length, 7);
  assert.equal(PLAY_ACTS.filter((a) => !a.isContinuation).length, 5);
  assert.equal(PLAY_ACTS.filter((a) => a.isContinuation).length, 2);
  const scenes = getAllScenes(PLAY_ACTS);
  assert.equal(scenes.length, 18);
  assert.deepEqual(
    scenes.map((s) => s.scene.number),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
  );
});

test('continuation scenes 13-18 each have a unique 3D image asset', () => {
  const continuationScenes = getAllScenes(PLAY_ACTS).filter((s) => s.act.isContinuation);
  assert.equal(continuationScenes.length, 6);
  const uniqueSrcs = new Set(continuationScenes.map((s) => s.scene.visual.src));
  assert.equal(uniqueSrcs.size, 6);
});

test('getAdjacentScene navigates sequentially and bounds at ends', () => {
  assert.equal(getAdjacentScene(PLAY_ACTS, 1, 'prev'), null);
  assert.equal(getAdjacentScene(PLAY_ACTS, 1, 'next')?.scene.number, 2);
  assert.equal(getAdjacentScene(PLAY_ACTS, 12, 'next')?.scene.number, 13);
  assert.equal(getAdjacentScene(PLAY_ACTS, 18, 'next'), null);
  assert.equal(getAdjacentScene(PLAY_ACTS, 18, 'prev')?.scene.number, 17);
});

test('computeReadingProgress returns bounded integer percentage', () => {
  assert.equal(computeReadingProgress(1, 18), 6);
  assert.equal(computeReadingProgress(9, 18), 50);
  assert.equal(computeReadingProgress(18, 18), 100);
  assert.equal(computeReadingProgress(0, 0), 0);
});

test('getUniqueSpeakers includes core and continuation characters', () => {
  const speakers = getUniqueSpeakers(PLAY_ACTS);
  for (const name of [
    'BU TINI',
    'PAK DARTO',
    'SEMAR',
    'GARENG',
    'PETRUK',
    'BAGONG',
    'ADIPATI JAGARWESI',
    'PETAPA',
    'RAKA (KURIR)',
    'SAUDAGAR WIRYA',
    'PAK KARSO',
  ]) {
    assert.ok(speakers.includes(name), `Expected speaker ${name}`);
  }
});

test('filterScriptEntries matches speaker and verbatim quote accurately', () => {
  const byQuote = filterScriptEntries(PLAY_ACTS, 'air gula', 'SEMUA');
  assert.equal(byQuote.length, 1);
  assert.equal(byQuote[0].scene.number, 1);

  const bySpeaker = filterScriptEntries(PLAY_ACTS, '', 'PETAPA');
  assert.equal(bySpeaker.length, 1);
  assert.equal(bySpeaker[0].scene.number, 7);
  assert.ok(bySpeaker[0].entries.every((e) => e.type === 'dialogue' && e.speaker === 'PETAPA'));

  const byNewSpeaker = filterScriptEntries(PLAY_ACTS, '', 'SAUDAGAR WIRYA');
  assert.equal(byNewSpeaker.length, 2);

  const noMatch = filterScriptEntries(PLAY_ACTS, 'kalimat_tidak_ada_xyz', 'SEMUA');
  assert.equal(noMatch.length, 0);
});

test('adegan 9 preserves exact original reference note', () => {
  const all = getAllScenes(PLAY_ACTS);
  const scene9 = all.find((item) => item.scene.number === 9);
  assert.ok(scene9);
  assert.equal(scene9.scene.entries.length, 1);
  assert.ok(scene9.scene.entries[0].text.includes('Kekuasaan itu seperti obor.'));
});

test('countDialoguesBySpeaker counts Semar as the most frequent speaker', () => {
  const counts = countDialoguesBySpeaker(PLAY_ACTS);
  assert.ok(counts['SEMAR'] > 20);
  assert.ok(counts['BAGONG'] >= 10);
});
