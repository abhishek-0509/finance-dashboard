import TransactionsTable from '../components/TransactionsTable'

export default function Transactions() {
  return (
    <div className="space-y-6">
      
      <h1 className="text-3xl font-bold">Transactions</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-5 rounded-2xl">
          <p className="text-gray-400">Total Spent</p>
          <h2 className="text-2xl font-bold text-red-400">₹22,500</h2>
        </div>

        <div className="glass p-5 rounded-2xl">
          <p className="text-gray-400">Total Received</p>
          <h2 className="text-2xl font-bold text-green-400">₹50,000</h2>
        </div>

        <div className="glass p-5 rounded-2xl">
          <p className="text-gray-400">Transactions</p>
          <h2 className="text-2xl font-bold">12</h2>
        </div>
      </div>

      {/* Table */}
      <TransactionsTable />

    </div>
  )
}