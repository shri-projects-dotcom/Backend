import express from "express";
import  {createExpense,deleteData,displayData, search, Update} from "../Controller/expensectrl.js"; 
//instance
const router=express.Router();
//routes
//instance.HttpMethod('path',handlerFunction)
router.post('/add',createExpense)
router.get('/view',displayData)
router.get('/Search/:id',search)
router.delete('/Delete/:id',deleteData)
router.put('/Update/:id',Update)
export default router;
