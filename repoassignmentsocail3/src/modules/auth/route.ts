import  container  from "../../lib/di/container";
import { Router } from "express";
import { TOKENS } from "../../lib/di/token";
import {AuthController} from "./controller/auth.controller";

const authRouter = Router();
const authController = container.resolve<AuthController>(TOKENS.AUTH_CONTROLLER);

authRouter.post('/register', authController.register);
authRouter.post('/reset-password-request', authController.resetPasswordRequest);
authRouter.post('/reset-password-by-token', authController.verifyResetPasswordToken);
authRouter.post('/reset-password', authController.resetPassword);
authRouter.post('/login', authController.login);
authRouter.post('/send-otp', authController.sendOtp);
export default authRouter;