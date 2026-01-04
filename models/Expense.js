import mongoose from "mongoose";
const {Schema}=mongoose;
const ExpSchema= new Schema({
    title:{type:String},
    amount:{type:Number},
    category:{type:String},
    date:{type:Date,default:Date.now}
})
export default mongoose.model("Expenses",ExpSchema);