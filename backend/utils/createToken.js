import jwt from "jsonwebtoken";

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  // Set JWT as an HTTP-Only Cookie
  res.cookie("jwtToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    maxAge: 3600000,
    // maxAge: 30 * 24 * 60 * 60 * 1000,
    
  });
  return token;
};

export default generateToken;
