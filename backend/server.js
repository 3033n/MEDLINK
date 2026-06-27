import dotenv from "dotenv";
import app from "./src/app.js";
import connectDatabase from "./src/config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`API running on port ${PORT}`);
  });
});
