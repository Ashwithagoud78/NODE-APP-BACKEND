import express from 'express'
import expressEjsLayouts from 'express-ejs-layouts'
import dotenv from 'dotenv'
import productRouter from './routes/productRoute.js'
import storeRouter from './routes/storeRoute.js'
import authAdminRouter from './routes/authAdminRoute.js'
import authUserRouter from './routes/authUserRoute.js'
import dbConnect from './config/db.js'
import cors from "cors"
import userRoutes from "./routes/userRoute.js"

dotenv.config()

const app = express()   // ✅ create app first
const PORT = process.env.PORT

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))

app.use(expressEjsLayouts)
app.set("layout","layout")

app.set("view engine","ejs")
app.set("views","views")

// Login page
app.use("/",authAdminRouter)

// api routes
app.use('/api',authUserRouter)
app.use('/api/store',storeRouter)

// admin routes
app.use('/admin/products',productRouter)
app.use("/admin/users",userRoutes)

const startServer = async()=>{
    await dbConnect()
    app.listen(PORT,()=>{
        console.log(`Server started on port ${PORT}`)
    })
}

startServer()