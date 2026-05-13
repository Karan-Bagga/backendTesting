import express from "express"
import connectDB from "./config/db.js"
import "dotenv/config"
import cors from "cors"
import session from "express-session";
import authroutes from "./routes/authRoutes.js"
const app= express();

const PORT =process.env.PORT || 5000
 
connectDB()

app.use(cors())
app.use(express.json())

app.use(
    session({
        secret:process.env.SESSION_KEY,
        resave:false,
        saveUninitialized:false,
        cookie:{
            httpOnly:true,
            maxAge:1*24*60*60*1000

        }
    })
)

app.use("/api/auth", authroutes);


app.listen(PORT,()=>{console.log(`server is running at http://localhost:${PORT}`)})