import { Link } from 'react-router-dom'
import { patients } from '../data/patients'

export function DashboardPage() {
  const highRiskCount = patients.filter((p) => p.riskLevel === 'High').length
  const upcomingAppointments = patients.filter((p) => p.nextAppointment >= '2026-04-30').length

  return (
    <section>
      <div className='page-heading'>
        <h2>Home Dashboard</h2>
        <p>Track performance and care operations from one place.</p>
      </div>

      <div className='metric-grid'>
        <article className='card metric-card'>
          <span>Total Active Patients</span>
          <strong>{patients.length}</strong>
        </article>
        <article className='card metric-card'>
          <span>High Risk Patients</span>
          <strong>{highRiskCount}</strong>
        </article>
        <article className='card metric-card'>
          <span>Upcoming Appointments</span>
          <strong>{upcomingAppointments}</strong>
        </article>
      </div>

      <article className='card'>
        <h3>Quick Actions</h3>
        <p className='muted'>Navigate quickly to your operational modules.</p>
        <div className='quick-actions'>
          <Link to='/analytics' className='primary-link'>
            Open Analytics
          </Link>
          <Link to='/patients' className='primary-link'>
            Open Patient Details
          </Link>
        </div>
      </article>
    </section>
  )
}
