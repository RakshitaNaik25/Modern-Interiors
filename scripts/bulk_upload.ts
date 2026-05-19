import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

// Load environment variables from .env.local
dotenv.config({ path: '.env.local' });

import prisma from '../lib/prisma';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function main() {
  const collectionsDir = path.join(process.cwd(), 'public', 'collections');
  
  if (!fs.existsSync(collectionsDir)) {
    console.log('Collections directory does not exist.');
    return;
  }

  const categories = await prisma.category.findMany();
  console.log(`Found ${categories.length} categories in DB.`);

  const folders = fs.readdirSync(collectionsDir);

  for (const folder of folders) {
    const folderPath = path.join(collectionsDir, folder);
    if (!fs.statSync(folderPath).isDirectory()) continue;

    console.log(`\nProcessing folder: ${folder}`);
    
    // Find matching category in DB (by slug or name)
    const category = categories.find(c => c.slug === folder || c.name.toLowerCase() === folder.toLowerCase());
    
    if (!category) {
      console.log(`  Warning: No matching category found in DB for folder '${folder}'. Skipping.`);
      continue;
    }

    const files = fs.readdirSync(folderPath).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    
    if (files.length === 0) {
      console.log(`  Folder is empty or contains no images.`);
      continue;
    }

    console.log(`  Found ${files.length} images. Starting import...`);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const filePath = path.join(folderPath, file);
      
      console.log(`  [${i+1}/${files.length}] Uploading ${file} to Cloudinary...`);
      
      try {
        // Upload to Cloudinary
        const uploadResult = await cloudinary.uploader.upload(filePath, {
          folder: `modern_interiors/products/${folder}`
        });

        const imageUrl = uploadResult.secure_url;
        const productName = `${category.name} Premium Design ${i + 1}`;
        const price = 5000 + (Math.floor(Math.random() * 10) * 1000); // Random price between 5000-14000

        // Create product in DB
        const product = await prisma.product.create({
          data: {
            name: productName,
            description: `Premium ${category.name.toLowerCase()} design perfectly suited for modern interiors. High-quality materials and exquisite craftsmanship.`,
            price: price,
            categoryId: category.id,
            rating: 5,
            images: {
              create: [
                {
                  imageUrl: imageUrl,
                  isPrimary: true
                }
              ]
            }
          }
        });

        console.log(`    -> Created product: ${product.name} (ID: ${product.id})`);
        
        // Move the file to an 'imported' subfolder so it doesn't get uploaded twice on next run
        const importedDir = path.join(folderPath, 'imported');
        if (!fs.existsSync(importedDir)) {
          fs.mkdirSync(importedDir);
        }
        fs.renameSync(filePath, path.join(importedDir, file));

      } catch (err) {
        console.error(`    -> Error processing ${file}:`, err);
      }
    }
  }

  console.log('\nBulk import completed!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
