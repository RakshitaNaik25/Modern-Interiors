import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll('file') as File[];
    const subFolder = formData.get('folder') as string || 'uncategorized';

    console.log(`[Upload API] Received ${files.length} files for folder: ${subFolder}`);

    if (!process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      console.error('[Upload API] Cloudinary credentials missing in environment variables');
      return NextResponse.json({ error: 'Cloudinary configuration error' }, { status: 500 });
    }

    const uploadedUrls: string[] = [];
    const cloudinaryFolder = `modern_interiors/products/${subFolder}`;

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: cloudinaryFolder, resource_type: 'auto' },
          (error, result) => {
            if (error) {
              console.error('[Upload API] Cloudinary Stream Error:', error);
              reject(error);
            } else {
              resolve(result);
            }
          }
        );
        uploadStream.end(buffer);
      });

      const url = (uploadResult as any).secure_url;
      console.log(`[Upload API] Successfully uploaded to: ${url}`);
      uploadedUrls.push(url);
    }

    return NextResponse.json({ urls: uploadedUrls }, { status: 200 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 });
  }
}
