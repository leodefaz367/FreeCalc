import { Schema, model } from "mongoose"
import bcrypt from "bcryptjs"
import { randomBytes } from "node:crypto"

const freelancerSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    apellido: {
      type: String,
      required: true,
      trim: true
    },
    direccion: {
      type: String,
      trim: true,
      default: null
    },
    celular: {
      type: String,
      trim: true,
      default: null
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    status: {
      type: Boolean,
      default: true
    },
    token: {
      type: String,
      default: null
    },
    tokenExpires: {
      type: Date,
      default: null
    },
    confirmEmail: {
      type: Boolean,
      default: false
    },
    rol: {
      type: String,
      default: "freelancer"
    }
  },
  {
    timestamps: true
  }
)

freelancerSchema.methods.encryptPassword = async function (password) {
  const salt = await bcrypt.genSalt(10)
  const passwordEncryp = await bcrypt.hash(password, salt)
  return passwordEncryp
}

freelancerSchema.methods.matchPassword = async function (password) {
  const response = await bcrypt.compare(password, this.password)
  return response
}

freelancerSchema.methods.createToken = function () {
  const tokenGenerado = randomBytes(20).toString("hex")
  this.token = tokenGenerado
  return tokenGenerado
}

export default model("Freelancer", freelancerSchema)
