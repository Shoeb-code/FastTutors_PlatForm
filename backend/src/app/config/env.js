import dotenv from 'dotenv'
dotenv.config();

export const env={
    PORT:process.env.PORT,
    MONGO_URI:process.env.MONGO_URI,
    REDIS_URL:process.env.REDIS_URL,
    
    JWT_ACCESS_SECRET:process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET:process.env.JWT_REFRESH_SECRET,

    BREVO_SENDER_NAME:process.env.BREVO_SENDER_NAME,
    BREVO_SENDER_EMAIL:process.env.BREVO_SENDER_EMAIL,
    BREVO_API_KEY:process.env.BREVO_API_KEY,
    
    CLOUDINARY_CLOUD_NAME:process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY:process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET:process.env.CLOUDINARY_API_SECRET,

    FRONTEND_URL:process.env.FRONTEND_URL,
    LOCATION_PROVIDER:process.env.LOCATION_PROVIDER,
    MAPBOX_SECRET_TOKEN: process.env.MAPBOX_SECRET_TOKEN,

    NODE_ENV:process.env.NODE_ENV,
}