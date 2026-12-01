import {Router} from 'express';
import  container  from '../../lib/di/container';
import { TOKENS } from '../../lib/di/token';
import { multerUpload, multerUploadSingle } from '../../lib/media/multer';
import { authGuard } from '../../lib/middleware/authGuard';
import { userController } from './user.controller';

const userControllerInstance = container.resolve<userController>(TOKENS.USER_CONTROLLER);
const userRouter = Router();
userRouter.get('/getUserByEmail', userControllerInstance.getUserByEmail);
userRouter.post('/follow', userControllerInstance.followUser);
userRouter.post('/unfollow', userControllerInstance.unfollowUser);
userRouter.get('/search', userControllerInstance.searchUsersController);
userRouter.post('/updatePrivacy', userControllerInstance.updatePrivacyController);
userRouter.post('/deleteProfilePicture', authGuard, userControllerInstance.deleteProfilePictureController);
userRouter.post('/uploadProfilePicture',multerUploadSingle("profilePicture"),userControllerInstance.uploadProfilePictureController);
userRouter.post('/uploadProfilePicturePresignedUrl',authGuard,userControllerInstance.uploadProfilePicturePresignedUrl);

export default userRouter;