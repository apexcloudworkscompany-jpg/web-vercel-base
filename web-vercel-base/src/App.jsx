import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1 className="text-2xl font-bold">Apex Cloudworks — Inicio</h1>
}

function Stack() {
  return <h1 className="text-2xl font-bold">Servicios y Stack</h1>
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex gap-4 p-4 border-b">
        <Link to="/" className="underline">Inicio</Link>
        <Link to="/stack" className="underline">Stack</Link>
      </nav>
      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stack" element={<Stack />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
