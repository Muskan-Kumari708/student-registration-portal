import mongoose from 'mongoose'

const { Schema } = mongoose

const personalSchema = new Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  dob: { type: String, required: true },
  gender: { type: String, required: true },
  nationality: { type: String, required: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true },
  alternatePhone: String,
  address: { type: String, required: true, trim: true },
  city: { type: String, required: true, trim: true },
  state: { type: String, required: true },
  pin: { type: String, required: true },
  category: String,
  disability: String,
}, { _id: false })

const parentsSchema = new Schema({
  fatherName: { type: String, required: true, trim: true },
  fatherPhone: { type: String, required: true },
  fatherOccupation: String,
  fatherOccupationOther: String,
  motherName: { type: String, required: true, trim: true },
  motherPhone: { type: String, required: true },
  motherOccupation: String,
  motherOccupationOther: String,
  guardianName: String,
  guardianPhone: String,
  familyIncome: String,
}, { _id: false })

const educationSchema = new Schema({
  course: { type: String, required: true },
  specialization: String,
  specializationOther: String,
  university: String,
  otherUniversity: String,
  preferredCollege: String,
  otherCollegeName: String,
  admissionType: String,
  entranceExam: String,
  examScore: String,
  qualification: { type: String, required: true },
  institution: { type: String, required: true, trim: true },
  board: { type: String, required: true, trim: true },
  passingYear: { type: String, required: true },
  percentage: String,
  rollNumber: String,
  transferStudent: String,
  previousInstitution: String,
}, { _id: false })

const otherDetailsSchema = new Schema({
  hostel: String,
  hostelType: String,
  hostelNeeds: String,
  scholarship: String,
  scholarshipType: String,
  languages: String,
  achievements: String,
  gapYear: String,
  gapReason: String,
}, { _id: false })

const fileSchema = new Schema({
  fileName: { type: String, required: true },
  originalName: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  storagePath: { type: String, required: true },
}, { _id: false })

const applicationSchema = new Schema({
  applicationNumber: { type: String, required: true, unique: true },
  personal: { type: personalSchema, required: true },
  parents: { type: parentsSchema, required: true },
  education: { type: educationSchema, required: true },
  otherDetails: { type: otherDetailsSchema, default: () => ({}) },
  documents: {
    photo: { type: fileSchema, required: true },
    resume: { type: fileSchema, default: null },
    categoryCertificate: { type: fileSchema, default: null },
    disabilityCertificate: { type: fileSchema, default: null },
    examScorecard: { type: fileSchema, default: null },
    marksheet: { type: fileSchema, default: null },
    transferCertificate: { type: fileSchema, default: null },
  },
  status: { type: String, enum: ['submitted', 'under_review', 'accepted', 'rejected'], default: 'submitted' },
}, {
  timestamps: true,
  strict: 'throw',
  versionKey: false,
})

const Application = mongoose.model('Application', applicationSchema)

export default Application
