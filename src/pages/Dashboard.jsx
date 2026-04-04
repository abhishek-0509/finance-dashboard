import SummaryCard from '../components/SummaryCard'
import ChartArea from '../components/AreaChart'
import DonutChart from '../components/DonutChart'
import TransactionsTable from '../components/TransactionsTable'
import RoleSwitcher from '../components/RoleSwitcher'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <RoleSwitcher />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <SummaryCard title="Balance" value="₹1,20,000" />
        <SummaryCard title="Income" value="₹50,000" />
        <SummaryCard title="Expenses" value="₹20,000" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl">
          <h2>Overview</h2>
          <ChartArea />
        </div>

        <div className="glass p-6 rounded-2xl">
          <h2>Breakdown</h2>
          <DonutChart />
        </div>
      </div>

      <TransactionsTable />
    </div>
  )
}