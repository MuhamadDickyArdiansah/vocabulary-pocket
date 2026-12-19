import { Router } from "express";
import { UserController } from "../controller/user-controller.js";
import { authenticateToken } from "../middleware/auth-middleware.js";
import { PocketController } from "../controller/pocket-controller.js";

export const router = Router();

//user login api
router.post("/api/users",UserController.register);
router.post("/api/users/login",UserController.login);
router.get("/api/users/session", UserController.session);

//user api
router.get("/api/users", authenticateToken, UserController.get);
router.patch("/api/users/:id",UserController.update);
// Logout must work even when the session token is expired or invalid so the
// browser can always clear its cookie.
router.post("/api/users/logout", UserController.logout);
router.delete("/api/users/:id",UserController.delete);

// saved api
router.get("/api/pocket", authenticateToken, PocketController.list);
router.post("/api/pocket", authenticateToken, PocketController.save);
router.delete("/api/pocket/:id", authenticateToken, PocketController.remove);
router.get("/api/pocket/count", authenticateToken, PocketController.count);