import router from "../routes/users.routes";

export default (...roles) =>
  (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });
    if (!roles.includes(req.user.role))
      return res.status(403).json({ message: "Forbidden" });
    next();
  };
header footer home 
ich ImageCapture router 


"header and weis was it ist "