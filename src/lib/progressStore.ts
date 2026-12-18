// 進捗の保存先（ブラウザのlocalStorage）。ログインがないため、進捗はブラウザごとに保存される。
// 保存するのは「完了した項目（話・ミニワーク）」と「読みかけの話の再開位置」のみ。
// ミニワークの回答内容は保存しない。

const STORAGE_KEY = 'noma-progress';

interface StoredProgress {
  completed: string[]; // 完了した項目のキー（話: '1.1'、ミニワーク: '1-1'）
  resume: Record<string, number>; // 読みかけの話のキー → 次に表示する行の番号
}

function emptyProgress(): StoredProgress {
  return { completed: [], resume: {} };
}

function isStoredProgress(value: unknown): value is StoredProgress {
  if (typeof value !== 'object' || value === null) return false;
  const { completed, resume } = value as Record<string, unknown>;
  return (
    Array.isArray(completed) &&
    completed.every((key) => typeof key === 'string') &&
    typeof resume === 'object' &&
    resume !== null &&
    Object.values(resume).every((index) => typeof index === 'number')
  );
}

function read(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed: unknown = JSON.parse(raw);
    return isStoredProgress(parsed) ? parsed : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

// 保存に成功したらtrueを返す（容量超過やブラウザの設定で保存できないとfalse）
function write(progress: StoredProgress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function listCompletedKeys(): Set<string> {
  return new Set(read().completed);
}

// 完了を記録する。話の場合は再開位置も消し、次に開いたときは最初から再生する
export function markCompleted(itemKey: string): boolean {
  const progress = read();
  const { [itemKey]: _removed, ...resume } = progress.resume;
  const completed = progress.completed.includes(itemKey) ? progress.completed : [...progress.completed, itemKey];
  return write({ completed, resume });
}

export function getResumeIndex(itemKey: string): number | null {
  return read().resume[itemKey] ?? null;
}

export function saveResumeIndex(itemKey: string, entryIndex: number): boolean {
  const progress = read();
  return write({ ...progress, resume: { ...progress.resume, [itemKey]: entryIndex } });
}

export function resetProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 消せない環境では何もしない
  }
}
