import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Detection from './pages/Detection'
import About from './pages/About'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
        <Navbar />
        <main style={{ flex: 1, overflow: 'hidden', paddingTop: '56px' }}>
          <Routes>
            <Route path="/"          element={<Home />} />
            <Route path="/detection" element={<Detection />} />
            <Route path="/about"     element={<About />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
