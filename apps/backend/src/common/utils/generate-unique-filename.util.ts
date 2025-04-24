/**
 * Generates a unique filename based on the current timestamp and a random number.
 * @param filename - The original filename to generate a unique name for.
 * @returns A unique filename string.
 */
export function generateUniqueFilename(filename: string): string {
  const fileExtension = filename.split('.').pop();
  const uniqueName = `${Date.now()}-${Math.floor(Math.random() * 10000)}.${fileExtension}`;
  return uniqueName;
}
