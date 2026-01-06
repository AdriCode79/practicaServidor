import express from "express";
import dotenv from "dotenv";

dotenv.config();

import config from "@/config";

import listingRoutes from "@/routes/listingRoutes";
import userRoutes from "@/routes/userRoutes";
import categoryRoutes from "@/routes/categoryRoutes";
import favoriteRoutes from "@/routes/favoriteRoutes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/listings", listingRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/favorites", favoriteRoutes);

app.listen(config.PORT, () => {
  console.log(`Server is running on port http://localhost:${config.PORT}`);
});

export default app;
