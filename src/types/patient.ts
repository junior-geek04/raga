export type Patient = {
  id: string
  name: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  condition: string
  riskLevel: 'Low' | 'Medium' | 'High'
  nextAppointment: string
  lastVisit: string
  assignedDoctor: string
}
