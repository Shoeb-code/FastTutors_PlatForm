
import mongoose from "mongoose";
import crypto from "crypto";

const tutorSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true,
        index: true,
    },
    headline:{
        type:String,
        trim:true,
        maxlength:120,
        default:"",
    },
    bio:{
        type:String,
        trim:true,
        maxlength:1500,
        default:""
    },
    profilePhoto:{
        type:String,
        default:""
    },
    coverPhoto:{
      type: String,
      default: "",
    },
    gender:{
        type:String,
        enum:["male","female",'other'],
        default:"other",
    },
    dateOfBirth:{
        type:Date,
    },
    languages:[{
        type:String,
        trim:true
    }],

     /* ---------------- TEACHING INFO ---------------- */
     subjects:[{
        type:String,
        trim:true,
        index:true,
    }],

    teachingModes: [
        {
          type: String,
          enum: ["online", "offline", "hybrid"],
        },
      ],

      classes: [
        {
          type: String,
          trim: true,
        },
      ],

      expertise: [
        {
          type: String,
          trim: true,
        },
      ],

      experience: {
        type: Number,
        min: 0,
        default: 0,
      },

      fastCoins: {
        type: Number,
        default: 0,
        min: 0,
      },

      coinPurchaseHistory: [
        {
          packageName: {
            type: String,
            required: true,
          },
      
          coins: {
            type: Number,
            required: true,
          },
      
          amount: {
            type: Number,
            required: true,
          },
      
          paymentId: {
            type: String,
            default: "",
          },
      
          paymentStatus: {
            type: String,
            enum: [
              "pending",
              "success",
              "failed",
            ],
            default: "pending",
          },
      
          purchasedAt: {
            type: Date,
            default: Date.now,
          },
        },
      ],

      
      appliedTuitions: [
        {
          tuitionId: {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Tuition",
            required:true,
          },
      
          appliedAt: {
            type:Date,
            default:Date.now,
          },
      
          coinsUsed: {
            type: Number,
            default:5,
          },
        },
      ],

      /* ---------------- PRICING ---------------- */

      pricing: {
        hourlyRate: {
          type: Number,
          min: 0,
          default: 0,
          default: 0,
        },
  
        monthlyRate: {
          type: Number,
          min: 0,
          default: 0,
          default: 0,
        },
  
        freeDemoClass: {
          type: Boolean,
          default: false,
        },
      },

      education: [
        {
          degree: {
            type: String,
            trim: true,
          },
  
          institution: {
            type: String,
            trim: true,
          },
  
          specialization: {
            type: String,
            trim: true,
          },
          type: {
             type: String,
             enum: [ "10th","12th","Diploma","UG","PG","PhD", "Certification",],
             default: "UG",
                 },
          startYear: Number,
          endYear: Number,
        },
      ],
  

      workExperience: [
        {
          organization: String,
          role: String,
          startDate: Date,
          endDate: Date,
          currentlyWorking: {
            type: Boolean,
            default: false,
          },
        },
      ],

      /* ---------------- AVAILABILITY ---------------- */

    availability: [
        {
          day: {
            type: String,
            enum: [
              "monday",
              "tuesday",
              "wednesday",
              "thursday",
              "friday",
              "saturday",
              "sunday",
            ],
          },
  
          startTime: {
                type: String,
                match: /^([01]\d|2[0-3]):([0-5]\d)$/,
             },
  
          endTime: {
                type: String,
                match: /^([01]\d|2[0-3]):([0-5]\d)$/,
              },
        },
      ],

      /* ---------------- LOCATION ---------------- */

    location: {
        city: {
          type: String,
          trim: true,
          index: true,
        },
  
        state: {
          type: String,
          trim: true,
        },
  
        country: {
          type: String,
          trim: true,
          default: "India",
        },
  
        pincode: {
          type: String,
          trim: true,
          index: true,
        },

        areas: [
          {
            type: String,
            trim: true,
          },
        ],

        pincodes: [
          {
            type: String,
            trim: true,
          },
        ],
      },

      /* ---------------- NOTIFICATIONS / ALERTS ---------------- */

    notifications: {
        emailAlerts: {
          type: Boolean,
          default: true,
          index: true,
        },

        cityWideAlerts: {
          type: Boolean,
          default: false,
        },

        unsubscribeToken: {
          type: String,
          index: true,
        },
      },

      
      /* ---------------- SOCIAL LINKS ---------------- */

    socialLinks: {
        linkedin: {
          type: String,
          default: "",
        },
  
        youtube: {
          type: String,
          default: "",
        },
  
        website: {
          type: String,
          default: "",
        },

      },


      /* ---------------- ANALYTICS ---------------- */

    totalStudents: {
        type: Number,
        default: 0,
      },
  
      totalClasses: {
        type: Number,
        default: 0,
      },
  
      totalReviews: {
        type: Number,
        default: 0,
      },
  
      averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
  
      totalEarnings: {
        type: Number,
        default: 0,
      },
  
      profileViews: {
        type: Number,
        default: 0,
      },

      /* ---------------- STATUS ---------------- */

    isVerified: {
        type: Boolean,
        default: false,
        index: true,
      },
  
      isProfileCompleted: {
        type: Boolean,
        default: false,
      },
  
      isAvailable: {
        type: Boolean,
        default: true,
      },

  
      status: {
        type: String,
        enum: ["active", "blocked", "pending"],
        default: "pending",
        index: true,
      },
},{
    timestamps: true,
  })


  /* ---------------- HOOKS ---------------- */
  tutorSchema.pre("save", function () {
    if (!this.notifications) {
      this.notifications = {};
    }
    if (!this.notifications.unsubscribeToken) {
      this.notifications.unsubscribeToken = crypto.randomBytes(24).toString("hex");
    }
  });

  /* ---------------- INDEXES ---------------- */

  tutorSchema.index({
    subjects: 1,
    "location.city": 1,
    averageRating: -1,
  });

  tutorSchema.index({
    fastCoins: -1,
  });
  
  tutorSchema.index({
    "appliedTuitions.tuitionId":
      1,
  });
  
  tutorSchema.index({
    userId: 1,
    isVerified: 1,
  });

  tutorSchema.index({
    "location.city": 1,
    "location.areas": 1,
  });

  tutorSchema.index({
    "location.pincode": 1,
  });

  tutorSchema.index({
    "location.pincodes": 1,
  });

  tutorSchema.index({
    status: 1,
    isAvailable: 1,
    "notifications.emailAlerts": 1,
  });


const Tutor = mongoose.model("Tutor", tutorSchema);

export default Tutor;