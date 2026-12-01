import { createSlice } from '@reduxjs/toolkit'

export const initialForm = {
  firstName: '', lastName: '', dob: '', gender: '', nationality: 'India',
  email: '', phone: '', alternatePhone: '', address: '', city: '', state: '', pin: '',
  category: '', disability: 'No', photo: '',
  fatherName: '', fatherPhone: '', fatherOccupation: '',
  motherName: '', motherPhone: '', motherOccupation: '',
  guardianName: '', guardianPhone: '', familyIncome: '',
  resume: '',
  course: '', specialization: '', university: 'Bihar Engineering University, Patna (BEU)', otherUniversity: '',
  preferredCollege: '', admissionType: 'Regular', entranceExam: '', examScore: '',
  qualification: '', institution: '', board: '', passingYear: '', percentage: '', rollNumber: '',
  transferStudent: 'No', hostel: 'No', scholarship: 'No', languages: '', achievements: '',
  gapYear: 'No', gapReason: '', declaration: false,
}

const applicationSlice = createSlice({
  name: 'application',
  initialState: {
    form: initialForm,
    submitted: false,
    applicationNumber: '',
  },
  reducers: {
    updateField(state, action) {
      const { name, value } = action.payload
      state.form[name] = value
    },
    markSubmitted(state, action) {
      state.submitted = true
      state.applicationNumber = action.payload?.applicationNumber ?? ''
    },
    resetApplication() {
      return { form: initialForm, submitted: false, applicationNumber: '' }
    },
  },
})

export const { updateField, markSubmitted, resetApplication } = applicationSlice.actions
export default applicationSlice.reducer
