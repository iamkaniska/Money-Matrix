import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect('mongodb+srv://kaniska:dbawxcUmsnBjg0JE@cluster0.p25mgsm.mongodb.net/');
    console.log("Database connected successfully");
  } catch (err) {
    console.log(err);
  }
};
export default dbConnection;
