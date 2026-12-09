import { sendMailToRecoveryPassword, sendMailToRegister } from "../helpers/sendMail.js"
import { crearTokenJWT } from "../middlewares/JWT.js"
import Freelancer from "../models/Freelancer.js"

const registro = async (req, res) => {
  try {
    const { email, password } = req.body
    if (Object.values(req.body).includes("")) return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos" })
    const verificarEmailBDD = await Freelancer.findOne({ email })
    if (verificarEmailBDD) return res.status(400).json({ msg: "Lo sentimos, el email ya se encuentra registrado" })

    const nuevoFreelancer = new Freelancer(req.body)
    nuevoFreelancer.password = await nuevoFreelancer.encryptPassword(password)

    const token = nuevoFreelancer.createToken()
    nuevoFreelancer.tokenExpires = new Date(Date.now() + 60 * 60 * 1000)
    await sendMailToRegister(email, token)

    await nuevoFreelancer.save()
    res.status(201).json({ msg: "Revisa tu correo para confirmar tu cuenta" })
  } catch (error) {
    res.status(500).json({ msg: `❌ Error en el servidor - ${error}` })
  }
}

const confirmarMail = async (req, res) => {
  try {
    const { token } = req.params
    const freelancerBDD = await Freelancer.findOne({ token })
    if (!freelancerBDD) return res.status(404).json({ msg: "Token invalido o cuenta ya confirmada" })
    freelancerBDD.token = null
    freelancerBDD.tokenExpires = null
    freelancerBDD.confirmEmail = true
    await freelancerBDD.save()
    res.status(200).json({ msg: "Cuenta confirmada correctamente" })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: "Error en el servidor" })
  }
}

const recuperarPassword = async (req, res) => {
  try {
    const { email } = req.body
    if (!email) return res.status(404).json({ msg: "Debes ingresar un correo electronico" })
    const freelancerBDD = await Freelancer.findOne({ email })
    if (!freelancerBDD) return res.status(400).json({ msg: "El usuario no se encuentra registrado" })

    const token = freelancerBDD.createToken()
    freelancerBDD.token = token
    freelancerBDD.tokenExpires = new Date(Date.now() + 60 * 60 * 1000)
    await sendMailToRecoveryPassword(email, token)
    await freelancerBDD.save()

    res.status(200).json({ msg: "Revisa tu correo electronico para restablecer tu cuenta" })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: "Error en el servidor" })
  }
}

const comprobarTokenPasword = async (req, res) => {
  try {
    const { token } = req.params
    const freelancerBDD = await Freelancer.findOne({ token, tokenExpires: { $gt: new Date() } })
    if (freelancerBDD?.token !== token) return res.status(404).json({ msg: "Lo sentimos, no se puede validar la cuenta" })
    res.status(200).json({ msg: "Token confirmado, ya puedes crear tu nuevo password" })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: "Error en el servidor" })
  }
}

const crearNuevoPassword = async (req, res) => {
  try {
    const { password, confirmpassword } = req.body
    const { token } = req.params

    if (!password || !confirmpassword) {
      return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos" })
    }
    if (password !== confirmpassword) {
      return res.status(400).json({ msg: "Lo sentimos, las contraseñas no coinciden" })
    }

    const freelancerBDD = await Freelancer.findOne({ token, tokenExpires: { $gt: new Date() } })
    if (!freelancerBDD) {
      return res.status(404).json({ msg: "Lo sentimos, no se puede validar la cuenta" })
    }

    freelancerBDD.token = null
    freelancerBDD.tokenExpires = null
    freelancerBDD.password = await freelancerBDD.encryptPassword(password)
    await freelancerBDD.save()

    res.status(200).json({ msg: "Ya puedes iniciar sesión con tu nuevo password" })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: "Error en el servidor" })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (Object.values(req.body).includes("")) return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos" })
    const freelancerBDD = await Freelancer.findOne({ email }).select("-__v -updatedAt -createdAt")
    if (!freelancerBDD) return res.status(404).json({ msg: "El usuario no se encuentra registrado" })
    if (!freelancerBDD.confirmEmail) return res.status(403).json({ msg: "Debes verificar tu cuenta antes de iniciar sesión" })
    const verificarPassword = await freelancerBDD.matchPassword(password)
    if (!verificarPassword) return res.status(401).json({ msg: "El password no es correcto" })

    const { nombre, apellido, direccion, celular, _id, rol } = freelancerBDD
    const token = crearTokenJWT(freelancerBDD._id, freelancerBDD.rol)

    res.status(200).json({
      token,
      rol,
      nombre,
      apellido,
      direccion,
      celular,
      _id,
      email: freelancerBDD.email
    })
  } catch (error) {
    res.status(500).json({ msg: `Error en el servidor-${error}` })
  }
}

const perfil = (req, res) => {
  try {
    const { token, confirmEmail, createdAt, updatedAt, __v, ...datosPerfil } = req.freelancerHeader
    res.status(200).json({ datosPerfil })
  } catch (error) {
    res.status(500).json({ msg: `Error del servidor - ${error}` })
  }
}

export {
  registro,
  confirmarMail,
  recuperarPassword,
  comprobarTokenPasword,
  crearNuevoPassword,
  login,
  perfil
}
