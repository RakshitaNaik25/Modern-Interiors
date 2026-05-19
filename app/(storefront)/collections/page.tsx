import { getCategories } from '@/app/actions';
import CollectionsClient from './CollectionsClient';

export default async function CollectionsPage() {
  const categories = await getCategories();

  return (
    <main style={{ paddingTop: '100px', minHeight: '100vh', background: '#fcfaf7' }}>
      <CollectionsClient categories={categories} />
    </main>
  );
}
