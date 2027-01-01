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

test('contains all 5 acts and 12 original scenes in order', () => {
  assert.equal(PLAY_ACTS.length, 5);
  const scenes = getAllScenes(PLAY_ACTS);
  assert.equal(scenes.length, 12);
  assert.deepEqual(
    scenes.map((s) => s.scene.number),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  );
});

test('getAdjacentScene navigates sequentially and bounds at ends', () => {
  assert.equal(getAdjacentScene(PLAY_ACTS, 1, 'prev'), null);
  assert.equal(getAdjacentScene(PLAY_ACTS, 1, 'next')?.scene.number, 2);
  assert.equal(getAdjacentScene(PLAY_ACTS, 12, 'next'), null);
  assert.equal(getAdjacentScene(PLAY_ACTS, 12, 'prev')?.scene.number, 11);
});

test('computeReadingProgress returns bounded integer percentage', () => {
  assert.equal(computeReadingProgress(1, 12), 8);
  assert.equal(computeReadingProgress(6, 12), 50);
  assert.equal(computeReadingProgress(12, 12), 100);
  assert.equal(computeReadingProgress(0, 0), 0);
});

test('getUniqueSpeakers includes core characters from the original script', () => {
  const speakers = getUniqueSpeakers(PLAY_ACTS);
  for (const name of ['BU TINI', 'PAK DARTO', 'SEMAR', 'GARENG', 'PETRUK', 'BAGONG', 'ADIPATI JAGARWESI', 'PETAPA']) {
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

  const noMatch = filterScriptEntries(PLAY_ACTS, 'kalimat_tidak_ada_xyz', 'SEMUA');
  assert.equal(noMatch.length, 0);
});

test('adeagan 9 preserves exact original reference note', () => {
  const all = getAllScenes(PLAY_ACTS);
  const scene9 = all.find((item) => item.scene.number === 9);
  assert.ok(scene9);
  assert.equal(scene9.scene.entries.length, 1);
  assert.ok(scene9.scene.entries[0].text.includes('Kekuasaan itu seperti obor.'));
});

test('countDialoguesBySpeaker counts Semar as the most frequent speaker', () => {
  const counts = countDialoguesBySpeaker(PLAY_ACTS);
  assert.ok(counts['SEMAR'] > 10);
  assert.ok(counts['BAGONG'] >= 5);
});
