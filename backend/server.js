const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// ROUTES
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// ERRORS
app.use(notFound);
app.use(errorHandler);

app.listen(process.env.PORT, () =>
  console.log("API running on port", process.env.PORT)
);
