import Hero from '../../components/Hero'
import MenuList from '../../components/MenuList'

export default function Home() {
  return (
    <div className="container py-12">
      <Hero />

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Featured Menu</h2>
        <MenuList />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Gallery</h2>
        <p className="text-sm text-gray-600">Visit the gallery page for photos.</p>
      </section>
    </div>
  )
}
