import express, { request, response } from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import { Book } from "./models/bookModel.js";
import booksRoute from "./routes/bookRoute.js";
import cors from "cors";
import recommendRoutes from "./routes/recommend.js";
import summaryRoute from "./routes/summaryRoute.js";
import { initLlama } from "./services/llama.js";

const app = express();

app.use(express.json());
app.use(cors());
//api recommender route
app.use("/api", recommendRoutes);
//AI summary route
app.use(summaryRoute);
await initLlama();
// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     method: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type"],
//   })
// );

app.get("/", (request, response) => {
  console.log(request);
  return response.status(234).send("Welcome to MERN project");
}); //http method used for getting a resource from server
//mongoose allows an easy connection to mongoDB through javascript

app.use("/books", booksRoute);

mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("App connected to database");
    app.listen(PORT, () => {
      console.log(`App is listening to port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
