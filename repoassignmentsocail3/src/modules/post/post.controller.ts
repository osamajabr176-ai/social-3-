import { PostService } from "./post.service";
import { Request, Response, NextFunction } from "express";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../lib/di/token";

@injectable()
export class PostController {
    constructor(@inject(TOKENS.POST_SERVICE) private readonly postService: PostService) {}

    async createPost(req: Request, res: Response, next: NextFunction) {
        try {
            const data = req.body;
            const userId = req.user?.id;
            const key = req.pic;
            const createdPost = await this.postService.createPost(data,userId as string);
            res.status(201).json({

                message: 'Post Created Successfully', success: true, data: createdPost,url:key
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllPosts(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.id; 
            const posts = await this.postService.getAllPosts(userId as string);
            res.json({
                message: 'Posts Retrieved Successfully', success: true, data: posts,
            });
        } catch (error) {
            next(error);
        }
    }

    async getPostById(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.id;
            const postId = req.params.id as string;
            const post = await this.postService.getPostById(postId);
            res.json({
                message: 'Post Retrieved Successfully', success: true, data: post,
            });
        } catch (error) {
            next(error);
        }
    }

    async updatePost(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.id;
            const postId = req.params.id as string;
            const data = req.body;
            const updatedPost = await this.postService.updatePost(postId, data,userId as string);
            res.json({
                message: 'Post Updated Successfully', success: true, data: updatedPost,
            });
        } catch (error) {
            next(error);
        }
    }

    async deletePost(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.id;
            const postId = req.params.id as string;
            const deletedPost = await this.postService.deletePost(postId, userId as string);
            res.json({
                message: 'Post Deleted Successfully', success: true, data: deletedPost,
            });
        } catch (error) {
            next(error);
        }
    }

}
