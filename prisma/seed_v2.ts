import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter } as any);

async function main() {
  const categories = [
    { name: 'TV Unit', slug: 'tv-unit' },
    { name: 'Blinds', slug: 'blinds' },
    { name: 'Sofa', slug: 'sofa' },
    { name: 'Curtains', slug: 'curtains' },
    { name: 'Bedroom Interiors', slug: 'bedroom-interiors' },
  ];

  console.log('Seeding categories...');
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        image: `https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800`,
      },
    });
    console.log(`Created/Updated: ${created.name}`);
  }

  // Add some sample products for testing
  const tvUnit = await prisma.category.findUnique({ where: { slug: 'tv-unit' } });
  if (tvUnit) {
    await prisma.product.create({
      data: {
        name: 'Modern Wall Mounted TV Unit',
        description: 'Sleek design with ambient lighting.',
        price: 45000,
        categoryId: tvUnit.id,
        images: {
          create: [
            { imageUrl: 'https://images.unsplash.com/photo-1593073883300-349f2b87f015?auto=format&fit=crop&q=80&w=800', isPrimary: true },
            { imageUrl: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&q=80&w=800' }
          ]
        }
      }
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
