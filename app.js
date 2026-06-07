import express from "express";
import cors from "cors";
import { createSiteTable } from "./utils/createTable.js";
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json("Hello world");
});

createSiteTable();

app.listen(port, () => {
  console.log(`Server work in port ${port}`);
});
