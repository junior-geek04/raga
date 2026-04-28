import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const navItems = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/analytics', label: 'Analytics' },
  { path: '/patients', label: 'Patients' },
]

export function AppLayout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className='app-shell'>
      <aside className='sidebar'>
        <h1 className='brand'>CareOps Cloud</h1>
        <p className='muted'>{user?.email}</p>
        <nav className='nav'>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className='secondary-btn' onClick={handleLogout} type='button'>
          Logout
        </button>
      </aside>
      <main className='content'>
        <Outlet />
      </main>
    </div>
  )
}
