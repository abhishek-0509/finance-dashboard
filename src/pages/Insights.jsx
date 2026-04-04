import ChartArea from '../components/AreaChart'
import DonutChart from '../components/DonutChart'

export default function Insights() {
  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">Insights</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-5 rounded-2xl">
          <p className="text-gray-400">Savings Rate</p>
          <h2 className="text-2xl font-bold text-green-400">+18%</h2>
        </div>

        <div className="glass p-5 rounded-2xl">
          <p className="text-gray-400">Expense Growth</p>
          <h2 className="text-2xl font-bold text-red-400">+6%</h2>
        </div>

        <div className="glass p-5 rounded-2xl">
          <p className="text-gray-400">Net Balance</p>
          <h2 className="text-2xl font-bold">₹97,500</h2>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl">
          <h2 className="mb-4">Spending Trend</h2>
          <ChartArea />
        </div>

        <div className="glass p-6 rounded-2xl">
          <h2 className="mb-4">Category Split</h2>
          <DonutChart />
        </div>
      </div>

    </div>
  )
}