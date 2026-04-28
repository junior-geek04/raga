import { useMemo } from 'react'
import { PatientCard } from '../components/PatientCard'
import { PatientList } from '../components/PatientList'
import { patients } from '../data/patients'
import { usePatientViewStore } from '../store/patientViewStore'
import { triggerCareNotification } from '../services/notifications'

export function PatientsPage() {
  const { mode, setMode } = usePatientViewStore()

  const sortedPatients = useMemo(
    () => [...patients].sort((a, b) => a.nextAppointment.localeCompare(b.nextAppointment)),
    [],
  )

  return (
    <section>
      <div className='page-heading page-heading-row'>
        <div>
          <h2>Patient Details</h2>
          <p>Manage, monitor, and triage patient information.</p>
        </div>

        <div className='toolbar'>
          <div className='toggle-group' role='group' aria-label='Switch patient view'>
            <button
              className={mode === 'grid' ? 'toggle-btn active' : 'toggle-btn'}
              onClick={() => setMode('grid')}
              type='button'
            >
              Grid View
            </button>
            <button
              className={mode === 'list' ? 'toggle-btn active' : 'toggle-btn'}
              onClick={() => setMode('list')}
              type='button'
            >
              List View
            </button>
          </div>

          <button className='secondary-btn' type='button' onClick={triggerCareNotification}>
            Trigger Reminder
          </button>
        </div>
      </div>

      {mode === 'grid' ? (
        <div className='patient-grid'>
          {sortedPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <PatientList data={sortedPatients} />
      )}
    </section>
  )
}
