import { Route, Routes } from 'react-router-dom'
import { AboutPlaceholder } from './pages/AboutPlaceholder'
import { HomePage } from './pages/HomePage'
import { NotFoundPlaceholder } from './pages/NotFoundPlaceholder'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPlaceholder />} />
      <Route path="*" element={<NotFoundPlaceholder />} />
    </Routes>
  )
}
