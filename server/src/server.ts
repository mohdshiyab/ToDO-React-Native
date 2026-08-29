import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app";
import { connectDatabase } from "./config/database";

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDatabase();
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`TaskFlow API listening on port ${PORT}`);
  });
};

start();
