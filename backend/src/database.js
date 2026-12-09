import mongoose from "mongoose"

const connection = async () => {
  try {
    const uri = process.env.MONGODB_URI_LOCAL || process.env.MONGODB_URI
    if (!uri) {
      throw new Error("MONGODB_URI_LOCAL no definida")
    }
    const { connection } = await mongoose.connect(uri)
    console.log(`Database is connected on ${connection.host} - ${connection.port}`)
  } catch (error) {
    console.log(error)
  }
}

export default connection
