import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import routes from "./routes/index.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api", routes);
app.use(errorMiddleware);

const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`Fornecedor 360 API rodando em http://localhost:${port}`);
});
