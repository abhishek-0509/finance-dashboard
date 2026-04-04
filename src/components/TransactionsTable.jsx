import { useState } from 'react'
import { useRole } from '../context/RoleContext'

export default function TransactionsTable() {
  const { role } = useRole()

  const [data, setData] = useState([
    { name: 'Amazon', amount: '-₹2000' },
    { name: 'Salary', amount: '+₹50000' },
    { name: 'Swiggy', amount: '-₹500' },
  ])

  const handleDelete = (index) => {
    const updated = data.filter((_, i) => i !== index)
    setData(updated)
  }

  const handleAdd = () => {
    const name = prompt('Enter transaction name:')
    const amount = prompt('Enter amount (e.g. -₹500):')

    if (name && amount) {
      setData([...data, { name, amount }])
    }
  }

  return (
    <div className="glass rounded-2xl p-6">
      <h2 className="mb-4 text-lg">Transactions</h2>

      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className="flex justify-between items-center p-3 rounded-xl hover:bg-white/10">

            <div>
              <p>{item.name}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className={item.amount.includes('-') ? 'text-red-400' : 'text-green-400'}>
                {item.amount}
              </span>

              {role === 'Admin' && (
                <button
                  onClick={() => handleDelete(i)}
                  className="text-red-400 text-sm"
                >
                  Delete
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

      {role === 'Admin' && (
        <button
          onClick={handleAdd}
          className="mt-4 px-4 py-2 bg-green-500 rounded-lg"
        >
          + Add Transaction
        </button>
      )}
    </div>
  )
}