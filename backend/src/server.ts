import "dotenv/config";
import express, { type Request, type Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser" ;
import { connectDB } from "./configs/prisma.js";
import authRouter from "./routes/auth.route.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL , 
  credentials: true,
}) ) ; 

app.use(express.json()); 
app.use(cookieParser())


app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 5000);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Server is running!" });
});

app.use("/api/auth" , authRouter)

app.listen(PORT, () => {
  connectDB() ;
  console.log(`Server running at port: ${PORT}`);
});