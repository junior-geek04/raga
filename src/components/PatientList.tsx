import type { Patient } from '../types/patient'

type PatientListProps = {
  data: Patient[]
}

export function PatientList({ data }: PatientListProps) {
  return (
    <div className='table-wrapper'>
      <table className='patient-table'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Condition</th>
            <th>Doctor</th>
            <th>Risk</th>
            <th>Next Appointment</th>
          </tr>
        </thead>
        <tbody>
          {data.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>{patient.name}</td>
              <td>{patient.condition}</td>
              <td>{patient.assignedDoctor}</td>
              <td>
                <span className={`badge badge-${patient.riskLevel.toLowerCase()}`}>{patient.riskLevel}</span>
              </td>
              <td>{patient.nextAppointment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
