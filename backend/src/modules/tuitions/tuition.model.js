import mongoose from "mongoose";

const tuitionSchema = new mongoose.Schema(
    {
      parentId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "Parent",
        required: true,
      },

      studentClass: {
        type: String,
        required: true,
      },

      board: {
        type: String,
        required: true,
      },

      subject: {
        type: String,
        required: true,
      },

      numberOfStudents: {
        type: Number,
        default: 1,
      },

      teachingMode: {
        type: String,
        enum: ["online","offline","both",],
        required: true,
      },

      preferredTutorGender: {
        type: String,
        enum: ["male","female","any",],
        default:"any",
      },

      experienceRequired: {
        type: String,
      },

      classesPerWeek: {
        type: Number,
      },

      preferredTime: {
        type: String,
      },

      startDate: {
        type: Date,
      },

      fee: {
        type: Number,
      },

      isNegotiable: {
        type: Boolean,
        default: true,
      },

      description: {
        type: String,
        trim: true,
      },

      address: {
        country:String,
        state:String,
        city:String,
        area:String,
        fullAddress:String,
        pincode:String,
      },

      applicants:[
        {
          tutor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tutor",
          },
          appliedAt: {
            type: Date,
            default: Date.now,
          },
          status: {
            type: String,
            enum: ["pending","accepted","rejected",],
            default: "pending",
          },
        },
       ],
       
       fastCoins: {
        type: Number,
        required: true,
        default: 100,
      },
      
      status: {
        type: String,
        enum: [ "active","matched","closed",],
        default:"active",
      },
    },
    {
      timestamps: true,
    }
  );

const Tuition = mongoose.model("Tuition",tuitionSchema);

export default Tuition;