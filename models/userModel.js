const mongoose = require("mongoose");
const userShema = new mongoose.Schema(
  {
    name : {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],  
    }, 
    email : {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        unique: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"],
    },
    password : {
        type: String,
        required:  [true, "Password is required"],
        trim: true,
        minlength: [6, "Password must be at least 6 characters"],
    },
    role : {
        type: String,
        enum: ["user", "admin"],
        default: "user",
    },
    isActive : {
        type: Boolean,
        default: true,
    },
    isDeleted : {
        type: Boolean,
        default: false,
    },
    deletedAt : {
        type: Date,
        default: null,
    },
    refreshToken : {
        type: String,
        default: null,
        select: false,
    },
  },
  {
    timestamps: true,
  }
);
//hash password before saving
userShema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// campare password method
userShema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};
const UserModel = mongoose.model("User", userShema);

module.exports = UserModel;
