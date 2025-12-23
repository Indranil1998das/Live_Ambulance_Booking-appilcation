process.on("uncaughtException", (err) => {
  console.log(`Error : ${err.message}`);
  process.exit(1);
});
const { socketServer } = require("./socketServer");
const dbConnection = require("../backend/database/db");
const cloudinary = require("cloudinary");
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

socketServer.listen(process.env.PORT, () => {
  dbConnection();
  console.log(`SERVER IS RUNNING IN ${process.env.PORT} PORT`);
});

process.on("unhandledRejection", (err) => {
  console.log(`Error : ${err.message}`);
  console.log("your server will be close");
  socketServer.close(() => {
    process.exit(1);
  });
});
