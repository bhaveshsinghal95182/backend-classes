export const auth = (req, res, next) => {
  console.log(
    `🔐 Auth Middleware: ${req.method} ${req.originalUrl || req.url}`
  );
  const isAuthenticated = true;
  if (isAuthenticated) {
    next();
  } else {
    res.status(401).send("Unauthorized");
  }
};
