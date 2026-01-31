const express = require("express");
const app = express();
// const port = 3000;

const productRoutes = require("./routes/productRoute");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
// load env config
dotenv.config();

//body parser or middleware
app.use(express.json());
//connect to database
connectDB();

app.get("/", (req, res) => {
  console.log("I am inside Home page router");
  res.send("Hello, I am Sufiyan");
});

app.use("/api", productRoutes);

// ->/api/products

app.listen(process.env.PORT, () => {
  console.log(`Product App listen on port ${process.env.PORT}`);
});

module.exports = app;
