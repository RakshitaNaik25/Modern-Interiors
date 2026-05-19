import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import fs from 'fs';
import path from 'path';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter } as any);

async function main() {
  const count = await prisma.product.count();
  if (count > 0) {
    console.log(`✅ Already has ${count} products. Skipping.`);
    return;
  }

  const filePath = path.join(process.cwd(), 'data', 'products.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const products = JSON.parse(raw);

  const created = await prisma.product.createMany({
    data: products.map((p: any) => ({
      name: p.name,
      category: p.category,
      price: typeof p.price === 'number' ? p.price : parseInt(p.price),
      rating: p.rating || 5,
      description: p.description || p.name,
      longDescription: p.longDescription || p.description || p.name,
      image: p.image || 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
    })),
    skipDuplicates: true,
  });

  console.log(`✅ Seeded ${created.count} products into PostgreSQL!`);
}

main()
  .catch((e) => { console.error('Seed error:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
