import express from "express";
import path from "path";
import {ENV} from "./config/env.js";



const app = express()

const __dirname = path.resolve()

app.get("/api/health", (req, res) => {
  res.status(200).json({message: "Success"});
});

//make our app ready for deployment



app.listen(ENV.PORT, () => console.log("Server is up and running"));