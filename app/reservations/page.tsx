import ReservationForm from '../../components/ReservationForm'

export default function ReservationsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Reservations</h1>
      <p className="mt-2 text-gray-600">Use the form below to request a reservation. We will confirm via email or Fiverr.</p>

      <div className="mt-6 max-w-lg">
        <ReservationForm />
      </div>
    </div>
  )
}
