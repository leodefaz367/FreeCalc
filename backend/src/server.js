import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import routerFreelancers from "./routers/freelancer_routes.js"

const app = express()
dotenv.config()

app.use(express.json())
app.use(cors())

app.set("port", process.env.PORT || 3000)

app.get("/", (req, res) => res.status(200).json({ msg: "Bienvenido a la API de FreelanceCalc" }))
app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }))

app.use("/api", routerFreelancers)

app.use((req, res) => res.status(404).json({ msg: "Endpoint no encontrado - 404" }))

export default app
