import type { Patient } from '../types/patient'

type PatientCardProps = {
  patient: Patient
}

export function PatientCard({ patient }: PatientCardProps) {
  return (
    <article className='patient-card'>
      <header className='patient-card-header'>
        <h3>{patient.name}</h3>
        <span className={`badge badge-${patient.riskLevel.toLowerCase()}`}>{patient.riskLevel}</span>
      </header>
      <p className='patient-meta'>{patient.id} · {patient.gender}, {patient.age}</p>
      <p>{patient.condition}</p>
      <div className='patient-card-grid'>
        <span>
          <strong>Doctor:</strong> {patient.assignedDoctor}
        </span>
        <span>
          <strong>Next:</strong> {patient.nextAppointment}
        </span>
        <span>
          <strong>Last Visit:</strong> {patient.lastVisit}
        </span>
      </div>
    </article>
  )
}
