import { render } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { AboutPage } from '../pages/AboutPage'
import { HomeLayout } from '../pages/HomeLayout'
import { ItemDetailsPanel } from '../pages/ItemDetailsPanel'
import { NotFoundPage } from '../pages/NotFoundPage'

export function createAppRouter(initialEntry = '/') {
  return createMemoryRouter(
    [
      {
        path: '/',
        element: <HomeLayout />,
        children: [{ index: true, element: <ItemDetailsPanel /> }],
      },
      { path: '/about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
    { initialEntries: [initialEntry] },
  )
}

export function renderAppAt(initialEntry = '/') {
  const router = createAppRouter(initialEntry)
  render(<RouterProvider router={router} />)
  return router
}
