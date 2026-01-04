import mongoose from "mongoose";
const mongo_url = "mongodb+srv://shrinidhipoojary616_db_user:19818@cluster0.fmczt1a.mongodb.net/";
const mongoConnection = () => {
  try {
    const connection = mongoose.connect(mongo_url);
    console.log("database Connected");
  } catch (error) {
    console.log("error in db");
    console.log(error);
  }
};
export default mongoConnection;
