import { Route, Routes } from 'react-router-dom'
import { AboutPage } from './pages/AboutPage'
import { HomeLayout } from './pages/HomeLayout'
import { ItemDetailsPanel } from './pages/ItemDetailsPanel'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<ItemDetailsPanel />} />
      </Route>
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
