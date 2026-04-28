import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const admissionsData = [
  { month: 'Jan', admissions: 192 },
  { month: 'Feb', admissions: 214 },
  { month: 'Mar', admissions: 205 },
  { month: 'Apr', admissions: 241 },
  { month: 'May', admissions: 230 },
  { month: 'Jun', admissions: 258 },
]

const departmentData = [
  { name: 'Cardio', patients: 132 },
  { name: 'Ortho', patients: 87 },
  { name: 'Neuro', patients: 76 },
  { name: 'General', patients: 165 },
]

export function AnalyticsPage() {
  return (
    <section>
      <div className='page-heading'>
        <h2>Analytics</h2>
        <p>Operational KPIs and patient trend insights.</p>
      </div>
      <div className='charts-grid'>
        <article className='card'>
          <h3>Monthly Admissions</h3>
          <div className='chart-height'>
            <ResponsiveContainer width='100%' height='100%'>
              <AreaChart data={admissionsData}>
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='month' />
                <YAxis />
                <Tooltip />
                <Area type='monotone' dataKey='admissions' stroke='#1479ff' fill='#bfddff' />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className='card'>
          <h3>Patients by Department</h3>
          <div className='chart-height'>
            <ResponsiveContainer width='100%' height='100%'>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray='3 3' />
                <XAxis dataKey='name' />
                <YAxis />
                <Tooltip />
                <Bar dataKey='patients' fill='#16a34a' radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>
    </section>
  )
}
