import type { RouteObject } from 'react-router-dom'

import PrivateLayout from '@/components/layouts/private-layout'
import DashboardPage from '@/pages/dashboard/dashboard-page'
import RequireAuth from '@/routes/RequireAuth'

const privateRoutes: RouteObject[] = [
  {
    path: '/dashboard',
    element: (
      <RequireAuth>
        <PrivateLayout />
      </RequireAuth>
    ),
    children: [{ index: true, element: <DashboardPage /> }],
  },
]

export default privateRoutes
