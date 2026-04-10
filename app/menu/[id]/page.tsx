import MenuPage from '@/components/menu/MenuPage';

export default function MenuRoute({ params }: { params: { id: string } }) {
  return <MenuPage restaurantId={params.id} />;
}
