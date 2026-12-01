import { randomInt } from 'node:crypto'
import Application from '../models/applicationModel.js'
import { buildApplicationDocument, validateApplication } from '../models/applicationHelpers.js'
import { removeUploadedFiles } from '../middleware/uploadMiddleware.js'

function createApplicationNumber() {
  const suffix = randomInt(100000, 1000000)
  return `BEU-2024-2028-${Date.now()}-${suffix}`
}

export async function submitApplication(request, response, next) {
  try {
    let submittedForm = request.body?.form ?? request.body

    if (typeof submittedForm === 'string') {
      try {
        submittedForm = JSON.parse(submittedForm)
      } catch {
        await removeUploadedFiles(request.files)
        return response.status(400).json({ message: 'The form field must contain valid JSON.' })
      }
    }

    if (!submittedForm || typeof submittedForm !== 'object' || Array.isArray(submittedForm)) {
      await removeUploadedFiles(request.files)
      return response.status(400).json({ message: 'A valid application form is required.' })
    }

    const validationErrors = validateApplication(submittedForm, request.files)
    if (Object.keys(validationErrors).length > 0) {
      await removeUploadedFiles(request.files)
      return response.status(400).json({
        message: 'Please correct the application fields.',
        errors: validationErrors,
      })
    }

    const applicationNumber = createApplicationNumber()
    const application = buildApplicationDocument(submittedForm, applicationNumber, request.files)
    const savedApplication = await Application.create(application)

    return response.status(201).json({
      message: 'Application submitted successfully.',
      applicationNumber,
      id: savedApplication.id,
    })
  } catch (error) {
    await removeUploadedFiles(request.files)
    return next(error)
  }
}
