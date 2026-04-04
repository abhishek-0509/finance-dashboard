export default function SummaryCard({ title, value }) {
  return (
    <div className="p-6 rounded-2xl glass gradient-border">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  )
}