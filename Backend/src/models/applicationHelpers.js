const requiredFields = [
  'firstName',
  'lastName',
  'dob',
  'gender',
  'nationality',
  'email',
  'phone',
  'address',
  'city',
  'state',
  'pin',
  'fatherName',
  'fatherPhone',
  'motherName',
  'motherPhone',
  'course',
  'qualification',
  'institution',
  'board',
  'passingYear',
]

const personalFields = [
  'firstName', 'lastName', 'dob', 'gender', 'nationality', 'email',
  'phone', 'alternatePhone', 'address', 'city', 'state', 'pin',
  'category', 'disability',
]

const parentFields = [
  'fatherName', 'fatherPhone', 'fatherOccupation', 'fatherOccupationOther',
  'motherName', 'motherPhone', 'motherOccupation', 'motherOccupationOther',
  'guardianName', 'guardianPhone', 'familyIncome',
]

const educationFields = [
  'course', 'specialization', 'specializationOther', 'university',
  'otherUniversity', 'preferredCollege', 'otherCollegeName', 'admissionType',
  'entranceExam', 'examScore', 'qualification', 'institution', 'board',
  'passingYear', 'percentage', 'rollNumber', 'transferStudent',
  'previousInstitution',
]

const otherFields = [
  'hostel', 'hostelType', 'hostelNeeds', 'scholarship', 'scholarshipType',
  'languages', 'achievements', 'gapYear', 'gapReason',
]

function pickFields(source, fieldNames) {
  return Object.fromEntries(
    fieldNames
      .filter((fieldName) => source[fieldName] !== undefined)
      .map((fieldName) => [fieldName, source[fieldName]]),
  )
}

export function validateApplication(form, files = {}) {
  const errors = {}

  for (const fieldName of requiredFields) {
    if (typeof form[fieldName] !== 'string' || !form[fieldName].trim()) {
      errors[fieldName] = 'This field is required.'
    }
  }

  if (!files.photo?.[0]) {
    errors.photo = 'A student photo must be uploaded.'
  } else if (files.photo[0].size > 2 * 1024 * 1024) {
    errors.photo = 'Photo must be 2 MB or smaller.'
  }

  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  for (const phoneField of ['phone', 'fatherPhone', 'motherPhone']) {
    if (form[phoneField] && !/^\d{10}$/.test(String(form[phoneField]))) {
      errors[phoneField] = 'Enter a valid 10-digit mobile number.'
    }
  }

  if (form.declaration !== true) {
    errors.declaration = 'The declaration must be accepted.'
  }

  return errors
}

function fileMetadata(file) {
  if (!file) return null

  return {
    fileName: file.filename,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    storagePath: `uploads/${file.filename}`,
  }
}

export function buildApplicationDocument(form, applicationNumber, files = {}) {
  return {
    applicationNumber,
    personal: pickFields(form, personalFields),
    parents: pickFields(form, parentFields),
    education: pickFields(form, educationFields),
    otherDetails: pickFields(form, otherFields),
    documents: {
      photo: fileMetadata(files.photo?.[0]),
      resume: fileMetadata(files.resume?.[0]),
      categoryCertificate: fileMetadata(files.categoryCertificate?.[0]),
      disabilityCertificate: fileMetadata(files.disabilityCertificate?.[0]),
      examScorecard: fileMetadata(files.examScorecard?.[0]),
      marksheet: fileMetadata(files.marksheet?.[0]),
      transferCertificate: fileMetadata(files.transferCertificate?.[0]),
    },
    status: 'submitted',
    createdAt: new Date(),
    updatedAt: new Date(),
  }
}
