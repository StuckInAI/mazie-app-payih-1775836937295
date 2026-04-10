import ReservationPage from '@/components/reservation/ReservationPage';

export default function ReservationRoute({ params }: { params: { id: string } }) {
  return <ReservationPage restaurantId={params.id} />;
}
