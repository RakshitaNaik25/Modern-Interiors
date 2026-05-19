import React from 'react';
import WallpaperClient from './WallpaperClient';
import { wallpapers } from '@/data/wallpapers';

export const metadata = {
  title: 'Artistic Wallpapers | Modern Interiors',
  description: 'Premium designer wallpapers for modern interiors.',
};

export default function WallpapersPage() {
  return (
    <main style={{ background: '#fcfaf7' }}>
      <WallpaperClient wallpapers={wallpapers} />
    </main>
  );
}
