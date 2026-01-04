import Expense from "../models/Expense.js";
//CRUD->Create Retrieve Update Delete
export const createExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;
    const newExpense = await Expense.create({
      title: title,
      amount: amount,
      category: category,
    });
    res.json({
      message: "data inserted successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "internal server error",
      message: error,
      success: false,
    });
  }
};
export const displayData = async (req, res) => {
  try {
    const newData = await Expense.find();
    res.json({
      message: "Got data",
      success: true,
      data: newData,
    });
  } catch (error) {
    res.json({
      message: " data not found",
      success: false,
    });
  }
};
export const search = async (req, res) => {
  try {
    const id = req.params.id;
    const newUser = await Expense.findById(id);
    res.json({
      message: "User found",
      success: true,
      data: newUser,
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "User not found",
      success: false,
    });
  }
};
export const deleteData = async (req, res) => {
  try {
    const id = req.params.id;
    const delUser = await Expense.findByIdAndDelete(id);
    res.json({
      message: "User found and deleted",
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "User not found",
      success: false,
    });
  }
};
export const Update = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, amount, category } = req.body;
    const upUser = await Expense.findByIdAndUpdate(id, req.body, { new: true });
    res.json({
      message: "User found and Updated data",
      success: true,
      data: upUser,
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "User not found",
      success: false,
    });
  }
};
