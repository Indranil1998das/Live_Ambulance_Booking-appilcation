const tokenTosaveIntoCookies = (data, statusCode, res) => {
  let token = data.createJsonWebToken(data);
  const option = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
  };
  res.status(statusCode).cookie("token", token, option).json({
    success: true,
    data,
  });
};
module.exports = tokenTosaveIntoCookies;
