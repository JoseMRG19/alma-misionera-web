import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

export function SiteLayout() {
  return (
    <main>
      <Navbar />
      <Outlet />
    </main>
  )
}
