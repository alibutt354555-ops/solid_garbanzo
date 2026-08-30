export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Zanish Restaurant — Built with Solid Garbanzo starter
      </div>
    </footer>
  )
}
