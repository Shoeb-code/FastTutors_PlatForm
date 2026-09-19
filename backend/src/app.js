

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import router from './routes/index.js'

const app =express();

// cors 
const allowedOrigins= [
    "http://localhost:5173",
    "https://fast-tutors-plat-form-kws8cbbzv-shoeb-3.vercel.app",
]

// middleware 
app.use(
    cors({
       origin: function(origin , callback){
        //Allow requests without an origin 
        //Example: Postman , server-to-server requests

        if(!origin){
           return callback(null,true);
        }
        if(allowedOrigins.includes(origin)){
            return callback(null,true);
        }
        return callback(new Error("Not allowed by CORS"));
       },
       credentials: true,
}))

// body parser 
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// cookie parser
app.use(cookieParser());

// routes
app.get('/',(req,res)=>{
     res.status(200).json({
        success:true,
        message:"FastTutors backend is running"
     })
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





