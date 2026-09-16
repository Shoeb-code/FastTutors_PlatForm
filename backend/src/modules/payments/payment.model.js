
import mongoose from "mongoose";

const paymentSchema= new mongoose.Schema({
    tutorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Tutor",
        required:true,
        index:true
    },
   packageId: {
      type:String,
      required:true,

    },
    packageName:{
        type:String,
        required:true
    },
    coins:{
        type:Number,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    currency: {
      type: String,
      default: "INR",
    },

    orderId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    paymentId: {
      type: String,
      default: null,
      index: true,
    },

status: {
      type: String,
      enum: ["created", "success", "failed"],
      default: "created",
      index: true,
    },

    paymentMethod: {
      type: String,
      default: null,
    },

    credited: {
      type: Boolean,
      default: false,
    },

    paidAt: {
      type: Date,
      default: null,
    }, },  
{ timestamps: true, } )

const Payment = mongoose.model("Payment",paymentSchema);

export default Payment;