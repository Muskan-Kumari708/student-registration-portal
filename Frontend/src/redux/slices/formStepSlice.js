import { createSlice } from '@reduxjs/toolkit'

const formStepSlice = createSlice({
  name: 'formStep',
  initialState: { currentStep: 0 },
  reducers: {
    goToStep(state, action) {
      state.currentStep = action.payload
    },
    resetStep() {
      return { currentStep: 0 }
    },
  },
})

export const { goToStep, resetStep } = formStepSlice.actions
export default formStepSlice.reducer
