const cloudinary = require("cloudinary");

async function multipleImageUpload(imageArray, fileName) {
  try {
    let tempImageArray = [];
    for (const image of imageArray) {
      const myCloud = await cloudinary.v2.uploader.upload(image, {
        folder: fileName,
        width: 150,
        quality: "auto",
        crop: "scale",
      });
      tempImageArray.push({
        public_id: myCloud.public_id,
        url: myCloud.url,
      });
    }
    return tempImageArray;
  } catch (err) {
    throw "error in upload photo";
  }
}

module.exports = multipleImageUpload;
