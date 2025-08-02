import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="mb-4 text-center text-2xl font-bold underline text-blue-600">
      <Link to="/">Recipe Finder</Link>
    </nav>
  )
}
