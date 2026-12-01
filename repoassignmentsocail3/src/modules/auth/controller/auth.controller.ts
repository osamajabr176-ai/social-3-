import { NextFunction, Request, Response } from "express";
import {AuthService} from "../service/auth.service";
import { setCookies } from "../util";
import { toMs } from "../../../pkg/utils/time";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/token";

@injectable()
export class AuthController { 
    constructor(@inject(TOKENS.AUTH_SERVICE) private readonly authService: AuthService) {}
    async register(req: Request, res: Response, next: NextFunction) {
    try {
        const data = req.body // validateBody(registerDTO, req.body);
        console.log(data);
        const createdUser = await this.authService.register(data);
        res.status(201).json({
        message: 'User Created Successfully', success: true, data: createdUser,
});
} catch (error) {
        next(error);
    }
}

async verifyAccount(req: Request, res: Response, next: NextFunction) {

    try {

const data = req.body // validateBody(verifyAccountDTO, req.body);
const { email, code } = data;

const updatedUser = await this.authService.verifyAccount(email, code);
res.json({
message: 'User Verified Successfully', success: true, data: updatedUser,
});
} catch (error) {
next(error);
}
}

login= async(req: Request, res: Response, next: NextFunction) =>{
    try {
    
    
    const data = req.body // validateBody(loginDTO, req.body);
    const { email, password,token } = data
    const tokens = await this.authService.login(email, password,token);
    if (!tokens) return res.json({ message: "otp sent", success: true });

    console.log(token);
    setCookies(res, tokens.accessToken, tokens.refreshToken);
    res.json({message: 'User Login Successfully', success: true,});
    } catch (error) {
        console.log(error);
            next(error);
        }
}

async sendOtp(req: Request, res: Response, next: NextFunction) {
try {
const data = req.body // validateBody(sendOTPDto, req.body);
const { email } = data;
await this.authService.sendOtp(email);
res.json({ message: "new otp sent,check user email", success: true });
} catch (err) {
next(err);
}

}

async resetPassword(req: Request, res: Response, next: NextFunction) {
try {
const data = req.body // validateBody(resetPasswordDTO, req.body);
const { email, code, newPassword } = data;
await this.authService.resetPassword(email, code, newPassword);
res.json({
message: "password reset successfully",
success: true,
});
} catch (error) {
next(error);
}
}

async resetPasswordRequest(req: Request, res: Response, next: NextFunction) {
        try {
            await this.authService.resetPasswordRequest(req.body.email);
            res.json({ message: "reset password code sent to your email", success: true });
        } catch (error) {
            next(error);
        }
    }

async verifyResetPasswordToken(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, token,newPassword } = req.body;
            await this.authService.resetPasswordWithToken(email, token, newPassword);
            res.json({ message: "reset password token verified successfully", success: true });
        } catch (error) {
            next(error);
        }
    }

async loginWithGoogle(req: Request, res: Response, next: NextFunction) {
try {
const token = await this.authService.loginWithGoogle(req.body.idToken);
res.cookie('access_token', token, {
httpOnly: true, maxAge: toMs(1, 'hours'),
});
res.json({ message: "user login successfully", success: true });
} catch (error) {
next(error)
}
}

async refreshToken(req: Request, res: Response, next: NextFunction) {
try {
const { accessToken, refreshToken } = await this.authService.refreshTokenFn(req.cookies.refresh_token);
setCookies(res, accessToken, refreshToken)
res.json({
message: "refresh token successfully",
success: true,
data: { accessToken, refreshToken }
});

} catch (error) {
next(error);
}
}

async enable2StepVerification(req: Request, res: Response, next: NextFunction) {
try {
await this.authService.enable2StepVerification(req.body.email);
res.json('OK');
} catch (error) {
next(error);
}
}


async verifyCodeActiveTwoStepVerification(req: Request, res: Response, next: NextFunction) {
try {
await this.authService.verifyCodeActiveTwoStepVerification(req.body.email, req.body.code);
res.json('OK');
} catch (error) {
next(error);
}
}

async verifyCodeTwoStepVerification(req: Request, res: Response, next: NextFunction) {
try {
    const { accessToken, refreshToken } = await this.authService.verifyCodeTwoStepVerification(req.body.email, req.body.code);
    setCookies(res, accessToken, refreshToken);
    res.json('ok');
    } catch (error) {
            next(error);
        }
    }

}



