import "reflect-metadata"
import express from "express"
import cors from "cors"
import { AppDataSource } from "./config/database"
import todoRoutes from "./routes/todoRoutes"

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api", todoRoutes)

// Initialize database connection
AppDataSource.initialize()
    .then(() => {
        console.log("Data Source has been initialized!")
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`)
        })
    })
    .catch((error) => console.log("Error during Data Source initialization:", error))