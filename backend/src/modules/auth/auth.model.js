
import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    /* ---------------- BASIC INFO ---------------- */

    name:{
        type:String,
        required:true,
        trim: true,
        minlength: 2,
        maxlength: 50,
    },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
          },

          phone: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            index: true,
          },
      
          password: {
            type: String,
            required: true,
            minlength: 6,
            select: false,
          },

          /* ---------------- ROLE ---------------- */

    role: {
        type: String,
        enum: ["student", "tutor", "admin"],
        required: true,
        index: true,
      },
  
      /* ---------------- VERIFICATION ---------------- */
  
      isEmailVerified: {
        type: Boolean,
        default: false,
        index: true,
      },
  
      otp: {
        type: String,
        default: null,
        select: false,
      },

      otpExpiry: {
        type: Date,
        default: null,
        select: false,
      },

    

    status: {
        type: String,
        enum: ["active", "blocked", "suspended"],
        default: "active",
        index: true,
      },
  
      isProfileCompleted: {
        type: Boolean,
        default: false,
      },
  
      /* ---------------- SECURITY ---------------- */
  
      lastLogin: {
        type: Date,
      },
  
      loginAttempts: {
        type: Number,
        default: 0,
      },
  
      /* ---------------- PROFILE ---------------- */
  
      avatar: {
        type: String,
        default: "",
      },
    
},{
    timestamps: true,
  });

  /* ---------------- INDEXES ---------------- */

  userSchema.index({
    email: 1,
    role: 1,
  });
  
  userSchema.index({
    phone: 1,
    status: 1,
  });

const User = mongoose.model("User", userSchema);
export default User;