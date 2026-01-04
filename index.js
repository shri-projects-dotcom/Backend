import express from "express";
import cors from 'cors';
import mongoConnection from "./Db.js";
import expenseRouter from './Routes/expenseRoutes.js'
const App = express();
App.use(express.json());
App.use(cors())
mongoConnection();
//middleware
App.get("/test", (req, res) => {
  res.send("Hi i'm Backend");
});
const Port = 7000;
App.use('/expense',expenseRouter)
App.listen(Port, () => {
  console.log("backend runnin on port" + Port);
});
