import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "User Name is required"],
        trim: true,
        minLength: 3,
        maxLength: 55,
    
    },
    email: {
        type: String,
        required: [true, "User Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        minLength: 10,
        maxLength: 255,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "please fill a valid email address"]
    },
    password: {
        type: String,
        required: [true, "User Password is required"],
        trim: true,
        minLength: 6,
    }
    
}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;


 /* 
 {
 name:"Fares Ahmed",
 email:"fareselsisi35@gmail.com",
 password:"faress123"
 }
  */