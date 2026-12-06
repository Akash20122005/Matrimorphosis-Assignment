import { promises as fs } from 'fs';
import path from 'path';

/**
 * Reusable, promise-based JSON file helpers.
 * All reading / writing of the JSON "database" files goes through this module.
 */

/** Read a JSON file and return its parsed content. If the file does not exist (or is empty), `fallback` is returned when given. */
export const readJsonFile = async <T>(filePath: string, fallback?: T): Promise<T> => {
  try {
    const content = await fs.readFile(filePath, 'utf-8');
    if (content.trim() === '' && fallback !== undefined) {
      return fallback;
    }
    return JSON.parse(content) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT' && fallback !== undefined) {
      return fallback;
    }
    throw error;
  }
};

/** Write data to a JSON file (pretty printed). Written to a temp file first, then renamed, so a crash cannot leave half a file. */
export const writeJsonFile = async <T>(filePath: string, data: T): Promise<void> => {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tempPath, filePath);
};

// Serialises read-modify-write sequences so concurrent requests cannot overwrite each other's changes
let queue: Promise<unknown> = Promise.resolve();

export const runExclusive = <T>(task: () => Promise<T>): Promise<T> => {
  const result = queue.then(task, task);
  queue = result.catch(() => undefined);
  return result;
};
