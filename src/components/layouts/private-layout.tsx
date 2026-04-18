import { HiOutlineLogout, HiOutlineUser } from 'react-icons/hi'
import { Outlet, useNavigate } from 'react-router-dom'

import { useAuthStore } from '@/components/store/useAuthStore'
import { Button } from '@/components/ui/button'

const PrivateLayout = () => {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = () => {
    try {
      logout()
    } catch {
      throw new Error('Logout failed')
    }
    void navigate('/auth')
  }

  return (
    <div className="bg-background min-h-screen">
      <header className="border-border bg-card sticky top-0 z-10 border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <h1 className="text-foreground text-lg font-semibold">Mi Aplicación</h1>
          <div className="flex items-center gap-3">
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <HiOutlineUser className="h-4 w-4" />
              <span>Usuario</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <HiOutlineLogout className="mr-1 h-4 w-4" />
              Salir
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default PrivateLayout
