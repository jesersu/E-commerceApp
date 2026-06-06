import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ErrorBoundary from '@kombai/react-error-boundary'
import RootLayout from './src/components/RootLayout'
import HomePage from './src/pages/HomePage'
import InvitationsPage from './src/pages/InvitationsPage'
import ProductDetailPage from './src/pages/ProductDetailPage'
import ContactPage from './src/pages/ContactPage'
import NotFoundPage from './src/pages/NotFoundPage'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'invitaciones', element: <InvitationsPage /> },
      { path: 'invitaciones/:slug', element: <ProductDetailPage /> },
      { path: 'contacto', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)
