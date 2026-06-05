// lib/fileUpload.js
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function saveFile(file, folder) {
  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    const timestamp = Date.now();
    const originalName = file.name;
    const filename = `${timestamp}-${originalName}`;
    
    const uploadDir = path.join(process.cwd(), 'public/uploads', folder);
    await mkdir(uploadDir, { recursive: true });
    
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);
    
    return {
      filename,
      path: `/uploads/${folder}/${filename}`,
      size: buffer.length,
      mimetype: file.type
    };
  } catch (error) {
    console.error('File upload error:', error);
    throw error;
  }
}