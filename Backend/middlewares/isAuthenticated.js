import jwt from "jsonwebtoken";

const isAuthenticated = (req, res, next) => {
  try {
    let token;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    } else {
      return res.status(401).json({
        message: "Unauthorized: Please log in to continue",
        success: false,
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decoded.id || decoded.userId;

    if (!req.id) {
      return res.status(401).json({
        message: "Unauthorized: Invalid token payload",
        success: false,
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized: Invalid or expired token",
      success: false,
    });
  }
};

export default isAuthenticated;
