import { mkdirSync } from 'node:fs'
import { unlink } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path, { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import multer from 'multer'

const currentDirectory = dirname(fileURLToPath(import.meta.url))
const uploadDirectory = path.resolve(currentDirectory, '../../uploads')
mkdirSync(uploadDirectory, { recursive: true })

const allowedMimeTypes = {
  photo: new Set(['image/jpeg', 'image/png']),
  resume: new Set(['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
  categoryCertificate: new Set(['application/pdf', 'image/jpeg', 'image/png']),
  disabilityCertificate: new Set(['application/pdf', 'image/jpeg', 'image/png']),
  examScorecard: new Set(['application/pdf', 'image/jpeg', 'image/png']),
  marksheet: new Set(['application/pdf', 'image/jpeg', 'image/png']),
  transferCertificate: new Set(['application/pdf', 'image/jpeg', 'image/png']),
}

const allowedExtensions = {
  photo: new Set(['.jpg', '.jpeg', '.png']),
  resume: new Set(['.pdf', '.doc', '.docx']),
  categoryCertificate: new Set(['.pdf', '.jpg', '.jpeg', '.png']),
  disabilityCertificate: new Set(['.pdf', '.jpg', '.jpeg', '.png']),
  examScorecard: new Set(['.pdf', '.jpg', '.jpeg', '.png']),
  marksheet: new Set(['.pdf', '.jpg', '.jpeg', '.png']),
  transferCertificate: new Set(['.pdf', '.jpg', '.jpeg', '.png']),
}

const storage = multer.diskStorage({
  destination(request, file, callback) {
    callback(null, uploadDirectory)
  },
  filename(request, file, callback) {
    const extension = path.extname(file.originalname).toLowerCase()
    callback(null, `${randomUUID()}${extension}`)
  },
})

const upload = multer({
  storage,
  limits: {
    files: 7,
    fileSize: 10 * 1024 * 1024,
  },
  fileFilter(request, file, callback) {
    const allowedTypes = allowedMimeTypes[file.fieldname]
    const extension = path.extname(file.originalname).toLowerCase()

    if (!allowedTypes) {
      return callback(new Error(`Unexpected upload field: ${file.fieldname}`))
    }

    if (!allowedTypes.has(file.mimetype) || !allowedExtensions[file.fieldname].has(extension)) {
      return callback(new Error(`Unsupported file type for ${file.fieldname}.`))
    }

    return callback(null, true)
  },
})

const uploadFields = upload.fields(
  Object.keys(allowedMimeTypes).map((name) => ({ name, maxCount: 1 })),
)

export async function removeUploadedFiles(files = {}) {
  const uploaded = Object.values(files).flat()
  await Promise.all(uploaded.map((file) => unlink(file.path).catch(() => {})))
}

export function receiveApplicationFiles(request, response, next) {
  uploadFields(request, response, async (error) => {
    if (!error) return next()

    await removeUploadedFiles(request.files)
    const message = error instanceof multer.MulterError
      ? error.code === 'LIMIT_FILE_SIZE'
        ? 'Each uploaded file must be 10 MB or smaller.'
        : error.message
      : error.message

    return response.status(400).json({ message })
  })
}
