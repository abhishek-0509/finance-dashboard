import { NavLink } from 'react-router-dom'
import { Home, CreditCard, BarChart2 } from 'lucide-react'

const menu = [
  { name: 'Dashboard', path: '/', icon: Home },
  { name: 'Transactions', path: '/transactions', icon: CreditCard },
  { name: 'Insights', path: '/insights', icon: BarChart2 },
]

export default function Sidebar() {
  return (
    <div className="w-64 h-screen p-6 hidden md:flex flex-col glass">
      <h1 className="text-2xl font-bold mb-10 text-blue-400">Fintech</h1>

      <nav className="space-y-3">
        {menu.map((item, i) => {
          const Icon = item.icon

          return (
            <NavLink
              key={i}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl ${
                  isActive
                    ? 'bg-blue-500 text-white'
                    : 'hover:bg-white/10 text-gray-300'
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}