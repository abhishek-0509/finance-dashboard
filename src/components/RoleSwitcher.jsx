import { useRole } from '../context/RoleContext'

export default function RoleSwitcher() {
  const { role, setRole } = useRole()

  return (
    <button
      onClick={() => setRole(role === 'Viewer' ? 'Admin' : 'Viewer')}
      className="px-4 py-2 bg-blue-500 rounded-lg"
    >
      {role}
    </button>
  )
}