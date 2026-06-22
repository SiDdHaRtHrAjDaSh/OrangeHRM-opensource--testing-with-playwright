// utils/fileHelper.ts
import * as fs from 'fs';
import * as path from 'path';

export function createDummyFile(filename: string, sizeInMB: number): string {
  const filePath = path.join(__dirname, filename);
  const sizeInBytes = sizeInMB * 1024 * 1024;

  // Create a buffer filled with random data
  const buffer = Buffer.alloc(sizeInBytes, 'x');
  fs.writeFileSync(filePath, buffer);

  return filePath;
}

export function deleteDummyFile(filePath: string): void {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}