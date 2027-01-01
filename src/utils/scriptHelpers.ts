import type { Act, Scene, ScriptEntry } from '../data/scriptData';

export interface FlattenedScene {
  act: Act;
  scene: Scene;
}

export function getAllScenes(acts: Act[]): FlattenedScene[] {
  const result: FlattenedScene[] = [];
  for (const act of acts) {
    for (const scene of act.scenes) {
      result.push({ act, scene });
    }
  }
  return result;
}

export function getSceneByNumber(acts: Act[], sceneNumber: number): FlattenedScene | undefined {
  return getAllScenes(acts).find((item) => item.scene.number === sceneNumber);
}

export function getAdjacentScene(
  acts: Act[],
  currentSceneNumber: number,
  direction: 'prev' | 'next'
): FlattenedScene | null {
  const all = getAllScenes(acts);
  const idx = all.findIndex((item) => item.scene.number === currentSceneNumber);
  if (idx === -1) return null;
  const targetIdx = direction === 'next' ? idx + 1 : idx - 1;
  if (targetIdx < 0 || targetIdx >= all.length) return null;
  return all[targetIdx];
}

export function computeReadingProgress(currentSceneNumber: number, totalScenes: number): number {
  if (totalScenes <= 0) return 0;
  const clamped = Math.max(1, Math.min(currentSceneNumber, totalScenes));
  return Math.round((clamped / totalScenes) * 100);
}

export function getUniqueSpeakers(acts: Act[]): string[] {
  const seen = new Set<string>();
  const speakers: string[] = [];
  for (const act of acts) {
    for (const scene of act.scenes) {
      for (const entry of scene.entries) {
        if (entry.type === 'dialogue' && !seen.has(entry.speaker)) {
          seen.add(entry.speaker);
          speakers.push(entry.speaker);
        }
      }
    }
  }
  return speakers;
}

export function filterScriptEntries(
  acts: Act[],
  query: string,
  speaker: string
): Array<{
  act: Act;
  scene: Scene;
  entries: ScriptEntry[];
}> {
  const normalizedQuery = query.trim().toLowerCase();
  const filterBySpeaker = speaker && speaker !== 'SEMUA';

  const matches: Array<{ act: Act; scene: Scene; entries: ScriptEntry[] }> = [];

  for (const act of acts) {
    for (const scene of act.scenes) {
      const sceneMetaMatch =
        normalizedQuery.length > 0 &&
        (scene.title.toLowerCase().includes(normalizedQuery) ||
          scene.setting.toLowerCase().includes(normalizedQuery) ||
          scene.label.toLowerCase().includes(normalizedQuery) ||
          act.title.toLowerCase().includes(normalizedQuery));

      const filteredEntries = scene.entries.filter((entry) => {
        if (filterBySpeaker) {
          if (entry.type !== 'dialogue' || entry.speaker !== speaker) {
            return false;
          }
        }
        if (normalizedQuery.length === 0) return true;
        if (sceneMetaMatch && !filterBySpeaker) return true;
        if (entry.type === 'dialogue') {
          return (
            entry.text.toLowerCase().includes(normalizedQuery) ||
            entry.speaker.toLowerCase().includes(normalizedQuery) ||
            (entry.stageDirection?.toLowerCase().includes(normalizedQuery) ?? false)
          );
        }
        return entry.text.toLowerCase().includes(normalizedQuery);
      });

      if (filteredEntries.length > 0) {
        matches.push({ act, scene, entries: filteredEntries });
      }
    }
  }

  return matches;
}

export function countDialoguesBySpeaker(acts: Act[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const act of acts) {
    for (const scene of act.scenes) {
      for (const entry of scene.entries) {
        if (entry.type === 'dialogue') {
          counts[entry.speaker] = (counts[entry.speaker] ?? 0) + 1;
        }
      }
    }
  }
  return counts;
}
