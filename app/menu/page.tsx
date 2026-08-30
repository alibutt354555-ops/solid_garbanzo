export default function MenuPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold">Menu</h1>
      <p className="mt-2 text-gray-600">Our sample menu — replace with your real items.</p>

      <div className="mt-6 grid gap-4">
        <div className="p-4 border rounded">
          <h3 className="font-semibold">Garbanzo Special</h3>
          <p className="text-sm text-gray-600">Chickpea stew with seasonal vegetables — $12</p>
        </div>
        <div className="p-4 border rounded">
          <h3 className="font-semibold">Zanish Wrap</h3>
          <p className="text-sm text-gray-600">Grilled vegetables, hummus, greens — $9</p>
        </div>
      </div>
    </div>
  )
}
