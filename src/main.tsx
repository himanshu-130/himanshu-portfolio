import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import Shell from './components/Shell'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { ProjectPage, PublicationPage } from './pages/Detail'

// A fresh visit starts at the top. Only reload, back and forward bring back the old scroll position.
const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
if (visit?.type === 'navigate') {
  try {
    sessionStorage.removeItem('react-router-scroll-positions')
  } catch {
    // Storage can be blocked. Then there is no saved position to clear.
  }
}

const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/projects/:slug', element: <ProjectPage /> },
      { path: '/publications/:slug', element: <PublicationPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
