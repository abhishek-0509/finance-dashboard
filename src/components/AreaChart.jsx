import { AreaChart, Area, ResponsiveContainer } from 'recharts'

const data = [
  { value: 400 },
  { value: 300 },
  { value: 500 },
  { value: 200 },
  { value: 700 },
]

export default function ChartArea() {
  return (
    <div className="h-48">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <Area dataKey="value" stroke="#6366f1" fill="#6366f1" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}