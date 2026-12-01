import { configureStore } from '@reduxjs/toolkit'
import applicationReducer from './slices/applicationSlice.js'
import formStepReducer from './slices/formStepSlice.js'

const store = configureStore({
  reducer: {
    application: applicationReducer,
    formStep: formStepReducer,
  },
})

export default store
