import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Income', value: 400 },
  { name: 'Expenses', value: 300 },
]

const COLORS = ['#22c55e', '#ef4444']

export default function DonutChart() {
  return (
    <div className="h-48">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={60}>
            {data.map((entry, i) => (
              <Cell key={i} fill={COLORS[i]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}