import express from "express";
import {
  injectedCreateUserController,
  injectedLoginUserController,
} from "../../di/resolve";

const router = express.Router();

router.post("/register", (req, res) =>
  injectedCreateUserController.handle(req, res)
);

router.post("/login", (req, res) =>
  injectedLoginUserController.handle(req, res)
);

export default router;
