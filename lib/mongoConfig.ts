import mongoose from "mongoose";

const connectString = process.env.mongoConnectString as string;

const connectDb = () => {
  mongoose
    .connect(connectString)
    .then((res) => {
      console.log("Connected to mongoDB");
    })
    .catch((err) => {
      console.log(err);
    });
};

export default connectDb;
