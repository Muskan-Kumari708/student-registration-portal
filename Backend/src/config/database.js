import mongoose from 'mongoose'
import Application from '../models/applicationModel.js'

export async function connectMongoDb(connectionString) {
  await mongoose.connect(connectionString)
  await Application.init()
  const databaseName = mongoose.connection.name
  console.log(`Connected to MongoDB database: ${databaseName}`)
}

export async function closeDatabase() {
  await mongoose.disconnect()
}
