import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { Header } from "./Header"
import { Footer } from "./Footer"

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main key={pathname} className="flex-1 animate-fade-in-up">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
