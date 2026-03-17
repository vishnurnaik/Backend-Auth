import express from "express"
import cors from "cors"
import helmet from "helmet"

import authRoutes from "./routes/auth.routes"

const app = express()

app.use(cors())
app.use(helmet())
app.use(express.json())

app.use("/auth",authRoutes)

export default app