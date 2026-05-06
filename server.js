import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoute from "./src/routes/authRoutes.js";

dotenv.config();

const app = express();


app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://sistema-de-academia.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "ngrok-skip-browser-warning"]
}));


app.get("/", (req, res) => {
  res.status(200).json({ msg: "API funcionando" });
});


app.use("/auth", authRoute);

// porta
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});