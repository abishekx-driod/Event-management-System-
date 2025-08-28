import express from "express";
import { registerUser, getUserRegistrations, cancelRegistration } from "../controllers/registrationController.js";

const router = express.Router();

router.post("/", registerUser);
router.get("/:userId", getUserRegistrations);
router.delete("/:id", cancelRegistration);

export default router;

