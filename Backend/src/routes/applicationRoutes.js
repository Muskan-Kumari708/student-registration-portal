import { Router } from 'express'
import { submitApplication } from '../controllers/applicationController.js'
import { receiveApplicationFiles } from '../middleware/uploadMiddleware.js'

const applicationRouter = Router()

applicationRouter.post('/', receiveApplicationFiles, submitApplication)

export default applicationRouter
