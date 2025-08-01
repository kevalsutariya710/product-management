import express from "express";
import { addProducts } from "../controller/addProduct";
import multer from "multer";
import { getProducts } from "../controller/getProducts";
import { deleteProduct } from "../controller/deleteProduct";
import { updateProduct } from "../controller/updateProduct";
import { signIn } from "../controller/signIn";
import { signUp } from "../controller/signUp";
import { verifyToken } from "../helper/token";
import { signOut } from "../controller/signOut";

const route = express.Router();

const storage = multer.diskStorage({
  destination: (
    req,
    file,
    cb: (error: Error | null, destination: string) => void
  ) => {
    cb(null, "./images");
  },
  filename: (
    req,
    file,
    cb: (error: Error | null, filename: string) => void
  ) => {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage });

route.post("/signUp", signUp);
route.post("/signIn", signIn);
route.get("/signOut",verifyToken, signOut);
route.post("/addProduct", verifyToken, upload.single("image"), addProducts);
route.get("/products", verifyToken, getProducts);
route.put("/updateProduct", verifyToken, upload.single("image"), updateProduct);
route.delete("/delete/:id", verifyToken, deleteProduct);

export default route;
