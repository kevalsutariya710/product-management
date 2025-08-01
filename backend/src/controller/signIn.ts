import { Request, Response } from "express";
import { User } from "../model/user";
import bcrypt from "bcryptjs"
import { genToken } from "../helper/token";

export const signIn = async (req: Request, res: Response) => {
    try {    
        const { email, password } = req.body;
        if (email && password) {
            const isExist = await User.findOne({ email });
            if (isExist) {
                const passMatch = await bcrypt.compare(password, isExist.password!);
                const token = await genToken({ id: isExist._id });
                return passMatch ?
                    res.cookie('access_token', token, { httpOnly: true }).status(200).json({ message: 'user login successfully', token })
                    :
                    res.status(400).json({ error: 'enter valid password' })
            } else {
                res.status(400).json({ error: 'user not found' })
            }
        } else {
            res.status(400).json({ error: 'provide required information' })
        }
    } catch (error: any) {
        throw new Error(error)
    }
}