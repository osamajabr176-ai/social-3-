
import {UserRepository} from "./user.repository";
import  AppError  from "../../lib/error/error";
import { ICloudProvider } from "../../pkg/cloud/cloud.interface";
import { s3CloudProvider } from "../../lib/cloud/cloud.init";
import { injectable,inject } from "tsyringe";
import { TOKENS } from "../../lib/di/token";

@injectable()
export class userService {

    
    constructor(@inject(TOKENS.S3_PROVIDER)private readonly cloudProvider: ICloudProvider,
    @inject(TOKENS.USER_REPOSITORY) private readonly userRepository: UserRepository) {}
        
    async getUserByEmail(email: string) {
        return await this.userRepository.findByEmail(email);
    }


    async followUser(followerId:string, followingId:string) {

    if (followerId.toString() === followingId.toString()) {
        throw new AppError('You cannot follow yourself', 400);
    }

    const follower = await this.userRepository.findUserById(followerId);
    const following = await this.userRepository.findUserById(followingId);

    if (!follower || !following) {
        throw new AppError('User not found', 404);
    }

    const existingFollow = await this.userRepository.findFollow(
        followerId,
        followingId
    );

    if (existingFollow) {
        throw new AppError('You already follow this user', 400);
    }

    return await this.userRepository.createFollow(
        followerId,
        followingId
    );
}

async unfollowUser(followerId:string, followingId:string) {

    const existingFollow = await this.userRepository.findFollow(
        followerId,
        followingId
        );
    if (!existingFollow) {
        throw new AppError('You are not following this user', 400);
        }

    return await this.userRepository.deleteFollow(
        followerId,
        followingId
        );
    }

    async searchUsersService(search: string, userId: string) {

    if (!search || search.trim().length < 2) {
        throw new AppError('Enter at least 2 characters', 400);
    }

    return await this.userRepository.searchUsers(search, userId);
}

async updatePrivacyService(userId:string, isPrivate:boolean) {

    if (typeof isPrivate !== 'boolean') {
        throw new AppError('isPrivate must be a boolean', 400);
    }

    const user = await this.userRepository.updatePrivacy(userId, isPrivate);

    if (!user) {
        throw new AppError('User not found', 404);
    }

    return user;
}

uploadProfilePicture = async (userId:string, file: Express.Multer.File) => {
    
        const result = await this.cloudProvider.uploadFile(file, `profile-pictures/users/${userId}`);
    
        await this.userRepository.uploadProfilePicture(userId, result);
        return result;
    }

    uploadProfilePicturePresignedUrl = async (userId:string, file: Express.Multer.File) => {
    
    const presignedUrl = await this.cloudProvider.generatePresignedUrl(file, `profile-pictures/${userId}`);
    return presignedUrl;
    }
    deleteProfilePicture = async (userId:string) => {
        const user = await this.userRepository.findUserById(userId);
        if (!user) {
            throw new AppError('User not found', 404);
        }
        if (user.profilePicture) {
            await this.cloudProvider.deleteFile(user.profilePicture);
        }
        await this.userRepository.deleteProfilePicture(userId);
    }
}
