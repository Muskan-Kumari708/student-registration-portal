import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  CheckCircle2,
  FileText,
  GraduationCap,
  UserRound,
  UsersRound,
} from 'lucide-react'
import FormActions from '../components/FormActions.jsx'
import FormHeader from '../components/FormHeader.jsx'
import StepNavigation from '../components/StepNavigation.jsx'
import SubmissionSuccess from '../components/SubmissionSuccess.jsx'
import PersonalDetailsStep from '../components/steps/PersonalDetailsStep.jsx'
import ParentDetailsStep from '../components/steps/ParentDetailsStep.jsx'
import EducationStep from '../components/steps/EducationStep.jsx'
import OtherDetailsStep from '../components/steps/OtherDetailsStep.jsx'
import ReviewStep from '../components/steps/ReviewStep.jsx'
import { FieldOrderProvider } from '../components/FormFields.jsx'
import { markSubmitted, resetApplication, updateField } from '../redux/slices/applicationSlice.js'
import { goToStep, resetStep } from '../redux/slices/formStepSlice.js'

const steps = [
  { title: 'Personal details', icon: UserRound },
  { title: 'Parent details', icon: UsersRound },
  { title: 'Education', icon: GraduationCap },
  { title: 'Other details', icon: FileText },
  { title: 'Review & submit', icon: CheckCircle2 },
]

const requiredFieldsByStep = [
  ['firstName', 'lastName', 'dob', 'gender', 'nationality', 'email', 'phone', 'address', 'city', 'state', 'pin', 'photo'],
  ['fatherName', 'fatherPhone', 'motherName', 'motherPhone'],
  ['course', 'qualification', 'institution', 'board', 'passingYear'],
  [],
  ['declaration'],
]

const fieldOrderByStep = [
  ['firstName', 'lastName', 'dob', 'gender', 'nationality', 'email', 'phone', 'alternatePhone', 'category', 'categoryCertificate', 'address', 'city', 'state', 'pin', 'disability', 'disabilityCertificate', 'photo'],
  ['fatherName', 'fatherPhone', 'fatherOccupation', 'fatherOccupationOther', 'motherName', 'motherPhone', 'motherOccupation', 'motherOccupationOther', 'familyIncome', 'guardianName', 'guardianPhone'],
  ['course', 'specialization', 'specializationOther', 'university', 'otherUniversity', 'preferredCollege', 'otherCollegeName', 'admissionType', 'entranceExam', 'examScore', 'examScorecard', 'qualification', 'institution', 'board', 'passingYear', 'percentage', 'rollNumber', 'transferStudent', 'previousInstitution', 'resume', 'marksheet', 'transferCertificate'],
  ['hostel', 'hostelType', 'hostelNeeds', 'scholarship', 'scholarshipType', 'languages', 'achievements', 'gapYear', 'gapReason'],
  ['declaration'],
]

export default function AdmissionPage() {
  const dispatch = useDispatch()
  const form = useSelector((state) => state.application.form)
  const submitted = useSelector((state) => state.application.submitted)
  const applicationNumber = useSelector((state) => state.application.applicationNumber)
  const currentStep = useSelector((state) => state.formStep.currentStep)
  const [errors, setErrors] = useState({})
  const [editingFromReview, setEditingFromReview] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value, type, checked, files } = event.target
    if (type === 'file') {
      const selectedFile = files?.[0]
      if (!selectedFile) return

      const isPhoto = name === 'photo'
      const isResume = name === 'resume'
      const allowedTypes = isPhoto
        ? ['image/jpeg', 'image/png']
        : isResume
          ? ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
          : ['application/pdf', 'image/jpeg', 'image/png']
      const maxSizeInBytes = isPhoto ? 2 * 1024 * 1024 : 10 * 1024 * 1024

      if (!allowedTypes.includes(selectedFile.type)) {
        const message = isPhoto
          ? 'Choose a JPG or PNG image.'
          : isResume
            ? 'Choose a PDF or Word document.'
            : 'Choose a PDF, JPG or PNG document.'
        setErrors((currentErrors) => ({ ...currentErrors, [name]: message }))
        setSelectedFiles((currentFiles) => ({ ...currentFiles, [name]: null }))
        dispatch(updateField({ name, value: '' }))
        event.target.value = ''
        return
      }

      if (selectedFile.size > maxSizeInBytes) {
        const message = isPhoto ? 'Photo must be 2 MB or smaller.' : 'File must be 10 MB or smaller.'
        setErrors((currentErrors) => ({ ...currentErrors, [name]: message }))
        setSelectedFiles((currentFiles) => ({ ...currentFiles, [name]: null }))
        dispatch(updateField({ name, value: '' }))
        event.target.value = ''
        return
      }

      setSelectedFiles((currentFiles) => ({ ...currentFiles, [name]: selectedFile }))
      dispatch(updateField({ name, value: selectedFile.name }))
      clearFieldErrors(name)
      setSubmitError('')
      return
    }

    const isPhoneField = ['phone', 'alternatePhone', 'fatherPhone', 'motherPhone', 'guardianPhone'].includes(name)
    const nextValue = type === 'checkbox'
      ? checked
      : type === 'file'
        ? files?.[0]?.name ?? ''
        : isPhoneField
          ? value.replace(/\D/g, '').slice(0, 10)
        : value

    dispatch(updateField({ name, value: nextValue }))
    clearFieldErrors(name)
  }

  function clearFieldErrors(fieldName) {
    const dependentFields = {
      firstName: ['lastName'],
      email: ['phone'],
    }

    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors, [fieldName]: '' }
      for (const dependentField of dependentFields[fieldName] || []) {
        nextErrors[dependentField] = ''
      }
      return nextErrors
    })
  }

  function handleFieldFocus(event, fieldName) {
    const fieldOrder = fieldOrderByStep[currentStep] || []
    const currentFieldIndex = fieldOrder.indexOf(fieldName)
    if (currentFieldIndex < 1) return false

    const requiredFields = requiredFieldsByStep[currentStep] || []
    const previousRequiredFields = fieldOrder
      .slice(0, currentFieldIndex)
      .filter((previousField) => requiredFields.includes(previousField))

    for (const previousField of previousRequiredFields) {
      const value = readCurrentFieldValue(previousField)
      const message = getFieldValidationMessage(previousField, value, currentStep)

      if (message) {
        setErrors((currentErrors) => ({ ...currentErrors, [previousField]: message }))
        event.target.blur()
        return true
      }
    }

    return false
  }

  function getFieldProps(name) {
    return { name, value: form[name] ?? '', onChange: handleChange }
  }

  function getErrorMessage(name) {
    return errors[name]
      ? <span role="alert" className="mt-1.5 block text-xs font-normal text-rose-300">{errors[name]}</span>
      : null
  }

  function readCurrentFieldValue(fieldName) {
    const input = document.querySelector(`[name="${fieldName}"]`)
    if (!input) return form[fieldName]

    if (input.type === 'file') return input.files?.[0]?.name ?? ''
    return input.type === 'checkbox' ? input.checked : input.value
  }

  function getFieldValidationMessage(fieldName, value, stepIndex) {
    if (fieldName === 'declaration') {
      return value ? '' : 'The declaration must be accepted.'
    }

    if (requiredFieldsByStep[stepIndex]?.includes(fieldName) && !String(value ?? '').trim()) {
      return 'This field is required.'
    }

    if (fieldName === 'email' && value && !/^\S+@\S+\.\S+$/.test(String(value))) {
      return 'Enter a valid email address.'
    }

    if (['phone', 'fatherPhone', 'motherPhone'].includes(fieldName) && value && !/^\d{10}$/.test(String(value))) {
      return 'Enter a valid 10-digit mobile number.'
    }

    return ''
  }

  function validateCurrentStep(stepIndex) {
    const nextErrors = {}

    for (const fieldName of requiredFieldsByStep[stepIndex]) {
      // Read the live input as well as Redux state. Browsers can update date
      // inputs through the native picker before React's state has caught up.
      const currentValue = readCurrentFieldValue(fieldName)
      if (currentValue !== form[fieldName]) {
        dispatch(updateField({ name: fieldName, value: currentValue }))
      }
      const isMissing = fieldName === 'declaration'
        ? !currentValue
        : !String(currentValue ?? '').trim()

      if (isMissing) {
        nextErrors[fieldName] = fieldName === 'declaration'
          ? 'Please accept the declaration to continue.'
          : 'This field is required.'
      }
    }

    const emailValue = readCurrentFieldValue('email')
    if (stepIndex === 0 && emailValue && !/^\S+@\S+\.\S+$/.test(emailValue)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    const phonePattern = /^\d{10}$/
    for (const phoneField of stepIndex === 0
      ? ['phone']
      : stepIndex === 1
        ? ['fatherPhone', 'motherPhone']
        : []) {
      const phoneValue = readCurrentFieldValue(phoneField)
      if (phoneValue && !phonePattern.test(phoneValue)) {
        nextErrors[phoneField] = 'Enter a valid phone number.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function moveToStep(nextStep) {
    dispatch(goToStep(nextStep))
    setErrors({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleNext() {
    if (validateCurrentStep(currentStep)) {
      moveToStep(Math.min(currentStep + 1, steps.length - 1))
    }
  }

  function handleBack() {
    moveToStep(Math.max(currentStep - 1, 0))
  }

  function handleStepClick(stepIndex) {
    if (stepIndex <= currentStep) moveToStep(stepIndex)
  }

  function handleEditFromReview(stepIndex) {
    setEditingFromReview(true)
    moveToStep(stepIndex)
  }

  function handleSaveChanges() {
    if (!validateCurrentStep(currentStep)) return
    setEditingFromReview(false)
    moveToStep(4)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validateCurrentStep(currentStep)) return

    setSubmitting(true)
    setSubmitError('')

    try {
      const requestBody = new FormData()
      requestBody.append('form', JSON.stringify(form))

      for (const [fieldName, file] of Object.entries(selectedFiles)) {
        if (file) requestBody.append(fieldName, file)
      }

      const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'
      const response = await fetch(`${apiUrl}/api/applications`, {
        method: 'POST',
        body: requestBody,
      })
      const result = await response.json()

      if (!response.ok) {
        setErrors((currentErrors) => ({ ...currentErrors, ...result.errors }))
        throw new Error(result.message || 'Application could not be submitted.')
      }

      dispatch(markSubmitted({ applicationNumber: result.applicationNumber }))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (error) {
      setSubmitError(error.message || 'Cannot reach the backend. Make sure the API and MongoDB are running.')
    } finally {
      setSubmitting(false)
    }
  }

  function restartApplication(event) {
    event.preventDefault()
    dispatch(resetApplication())
    setErrors({})
    dispatch(resetStep())
    setEditingFromReview(false)
    setSelectedFiles({})
    setSubmitError('')
  }

  if (submitted) {
    const applicantName = [form.firstName, form.lastName].filter(Boolean).join(' ')
    return <SubmissionSuccess applicantName={applicantName} applicationNumber={applicationNumber} onRestart={restartApplication} />
  }

  const stepProps = {
    form,
    field: getFieldProps,
    update: handleChange,
    error: getErrorMessage,
  }

  const stepContent = [
    <PersonalDetailsStep key="personal" {...stepProps} />,
    <ParentDetailsStep key="parent" {...stepProps} />,
    <EducationStep key="education" {...stepProps} />,
    <OtherDetailsStep key="other" {...stepProps} />,
    <ReviewStep
      key="review"
      form={form}
      applicantName={[form.firstName, form.lastName].filter(Boolean).join(' ')}
      onEdit={handleEditFromReview}
      update={handleChange}
      error={getErrorMessage}
      submitError={submitError}
    />,
  ]

  return (
    <main className="min-h-screen bg-ink px-2 py-3 text-slate-100 min-[400px]:px-3 sm:px-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-line bg-panel shadow-panel sm:rounded-3xl">
        <FormHeader />
        <StepNavigation steps={steps} currentStep={currentStep} onStepChange={handleStepClick} />

        <form onSubmit={handleSubmit} noValidate>
          <div className="min-h-[220px] px-3 py-5 min-[400px]:px-4 sm:min-h-[320px] sm:px-8 sm:py-7 lg:px-10">
            <FieldOrderProvider onFieldFocus={handleFieldFocus}>
              {stepContent[currentStep]}
            </FieldOrderProvider>
          </div>
          <FormActions
            step={currentStep}
            onBack={handleBack}
            onNext={handleNext}
            returnToReview={editingFromReview}
            onSaveChanges={handleSaveChanges}
            submitting={submitting}
          />
        </form>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-line px-5 py-4 text-center text-[11px] text-slate-500 sm:flex-row sm:px-9 lg:px-11">
          <span>Bihar Engineering University · Admission session 2024–2028</span>
          <span>Your information is for this demo only</span>
        </div>
      </div>
      <p className="mx-auto mt-5 max-w-6xl text-center text-xs leading-5 text-slate-600">
        Application submission requires the backend and MongoDB to be running. Uploaded files are saved by the backend.
      </p>
    </main>
  )
}
