import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import prisma from '@/lib/prisma';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET(req: NextRequest) {
  
  try {
    const collectionsDir = path.join(process.cwd(), 'public', 'collections');
    
    if (!fs.existsSync(collectionsDir)) {
      return NextResponse.json({ error: 'Collections directory does not exist.' }, { status: 400 });
    }

    const categories = await prisma.category.findMany();
    const folders = fs.readdirSync(collectionsDir);
    const results = [];

    for (const folder of folders) {
      const folderPath = path.join(collectionsDir, folder);
      if (!fs.statSync(folderPath).isDirectory()) continue;
      
      const category = categories.find(c => c.slug === folder || c.name.toLowerCase() === folder.toLowerCase());
      
      if (!category) {
        results.push(`Skipped folder ${folder} - no matching DB category.`);
        continue;
      }

      const files = fs.readdirSync(folderPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
      
      if (files.length === 0) continue;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const filePath = path.join(folderPath, file);
        
        try {
          const uploadResult = await new Promise<any>((resolve, reject) => {
            cloudinary.uploader.upload(filePath, { folder: `modern_interiors/products/${folder}` }, (error, result) => {
              if (error) reject(error);
              else resolve(result);
            });
          });

          const imageUrl = uploadResult.secure_url;
          const productName = `${category.name} Premium Design ${i + 1}`;
          const price = 5000 + (Math.floor(Math.random() * 10) * 1000); 

          const product = await prisma.product.create({
            data: {
              name: productName,
              description: `Premium ${category.name.toLowerCase()} design perfectly suited for modern interiors. High-quality materials and exquisite craftsmanship.`,
              price: price,
              categoryId: category.id,
              rating: 5,
              images: {
                create: [{ imageUrl: imageUrl, isPrimary: true }]
              }
            }
          });

          results.push(`Created: ${product.name}`);
          
          const importedDir = path.join(folderPath, 'imported');
          if (!fs.existsSync(importedDir)) fs.mkdirSync(importedDir);
          fs.renameSync(filePath, path.join(importedDir, file));

        } catch (err: any) {
          results.push(`Error on ${file}: ${err.message}`);
        }
      }
    }

    return NextResponse.json({ success: true, results }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
