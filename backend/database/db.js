const mongoose = require("mongoose");
const dbConnection = () => {
  // console.log(process.env.DBURL);
  mongoose.connect(process.env.DBURL).then(() => {
    console.log(`DATABASE IS CONNECTED IN ${process.env.DBURL} URL `);
  });
};

module.exports = dbConnection;
