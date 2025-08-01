import { Request, Response } from "express";
import { User } from "../model/user";
import bcrypt from "bcryptjs"

export const signUp = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;
        if (email) {
            const isExist = await User.findOne({ email })
            if (isExist) {
                res.status(400).json({ error: 'user already exist' })
            }
        }
        if (name && email && password) {
            const hashedPassword = await bcrypt.hash(password, 12);
            const user = new User({
                name,
                email,
                password: hashedPassword
            })
            const savedUser = await user.save();
            // const token = await genToken({ id: savedUser._id })
            if (savedUser) {
                res.status(201).json({ message: 'user reg Successfully' })
            }
        } else {
            res.status(400).json({ error: 'Provide required information' });
        }
    } catch (error: any) {
        throw new Error(error)
    }

}