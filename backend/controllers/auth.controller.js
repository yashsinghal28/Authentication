import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import { generateVerificationCode } from '../utils/generateVerificationCode.js';
import { generateTokenAndSetCookie } from '../utils/generateTokenAndSetCookie.js';
import { sendVerificationEmail } from '../mailtrap/email.js';

export const signup = async (req, res) => {
    const {email, password, name} = req.body;

    try{
        if(!email || !password || !name) {
            return res.status(400).json({message: "Please fill all fields"});
        }

        const userAlreadyExists = await User.findOne({email});
        if(userAlreadyExists) {
            return res.status(400).json({success:false,message: "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const verificationToken = generateVerificationCode(); // Assuming you have a function to generate verification code
        const user = new User({
            email,
            password: hashedPassword,
            name,
            verificationToken,
            verificationTokenExpireAt: Date.now() + 24 * 60 * 60 * 1000 // Token valid for 24 hours
        });
        await user.save();

        //jwt

        generateTokenAndSetCookie(res, user._id);

        await sendVerificationEmail(user.email, verificationToken); // Assuming you have a function to send verification email
        return res.status(201).json({success:true, message: "User created successfully"});
    }catch(error) {
        return res.status(400).json({success:false, message: error.message});
    }
}

export const login = async (req, res) => {
    res.send("Login Route");
}

export const logout = async (req, res) => {
    res.send("Logout Route");
}