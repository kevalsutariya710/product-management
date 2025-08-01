import { Request, Response } from "express";
import { Product } from "../model/product";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const data = await Product.find({});

    if (data) {
      return res.status(200).json({ data: data });
    } else {
      return res.status(400).json({ error: "products not found" });
    }
  } catch (error) {
    return res.status(400).json({ error: error });
  }
};
