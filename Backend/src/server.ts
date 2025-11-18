import app from "./app";
import { db } from "./config/databaseConfig";
const port = process.env.PORT ?? 5000;

db();

app.listen(port, () => {
  console.log("Server started at port", port);
});
