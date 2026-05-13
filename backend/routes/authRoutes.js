import { Router } from "express";
import { Login, Register } from "../controllers/authControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const routes = Router();

routes.post("/register", Register);
routes.post("/login",Login)

routes.get("/profile",authMiddleware,(req,res)=>{
    res.json({message:"hello world"})
})
export default routes;