

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import router from './routes/index.js'

const app =express();

// middleware 
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

// routes
app.get('/',(req,res)=>{
    res.send("hello  backend")
})

 app.use("/api",router);

// error handler 
app.use((err,req,res,next)=>{
    res.status(err.status || 500).json({
        success:false,
        message:err.message || "Internal Server Error",
    })
})

export default app





