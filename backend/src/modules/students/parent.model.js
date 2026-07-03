import mongoose from "mongoose";

const parentSchema = new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        index: true,
      },

      phone: {
        type: String,
        required: true,
        trim: true,
        index: true,
      },

      isEmailVerified: {
        type: Boolean,
        default: true,
      },

      city: {
        type: String,
        trim: true,
      },

      state: {
        type: String,
        trim: true,
      },

      country: {
        type: String,
        default: "India",
      },
      role:{
        type:String,
        default:"parent",
      },
      pincode: 
      { type: String,},
    },
    {
      timestamps: true,
    }
  );

const Parent = mongoose.model("Parent",parentSchema);
export default Parent;