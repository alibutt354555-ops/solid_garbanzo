"use client"
import Link from 'next/link'

export default function Header() {
  const fiverr = process.env.NEXT_PUBLIC_FIVERR_URL || '#'

  return (
    <header className="bg-white border-b">
      <div className="container flex items-center justify-between py-4">
        <Link href="/">
          <a className="text-xl font-bold">Zanish Restaurant</a>
        </Link>

        <nav className="space-x-4">
          <Link href="/menu"><a className="text-sm">Menu</a></Link>
          <Link href="/about"><a className="text-sm">About</a></Link>
          <Link href="/gallery"><a className="text-sm">Gallery</a></Link>
          <Link href="/reservations"><a className="text-sm">Reservations</a></Link>
          <a className="ml-4 inline-block bg-amber-500 text-white px-3 py-1 rounded" href={fiverr} target="_blank" rel="noreferrer">Book on Fiverr</a>
        </nav>
      </div>
    </header>
  )
}
