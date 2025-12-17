import jwt from "jsonwebtoken";

const authGuard = (req, res, next) => {
    try {
        const token = req.cookies.jwtToken; // HttpOnly cookie
        console.log("test   >> ", req);

        if (!token) {
            return res.status(401).json({ message: "Not authorized, no token" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // add user payload to request
        next();
    } catch (error) {
        res.status(401).json({ message: "Not authorized, token failed" });
    }
};

export default authGuard;
