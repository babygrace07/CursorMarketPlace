import { ZodError } from "zod";

export const notFound = (_req, _res, next) => {
  next(new Error("Route introuvable"));
};

export const errorHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation des donnees echouee",
      errors: error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Identifiant invalide",
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Une ressource avec cette valeur existe deja",
    });
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || "Erreur interne du serveur";

  return res.status(statusCode).json({
    success: false,
    message,
  });
};
