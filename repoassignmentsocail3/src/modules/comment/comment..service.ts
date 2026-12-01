import { CommentRepository } from "./comment.repository";
import { Icomment } from "../../lib/interface/interface";
import AppError from "../../lib/error/error";
import { PostRepository } from "../post/post..repository";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../lib/di/token";

@injectable()
export class CommentService {
    constructor( @inject(TOKENS.COMMENT_REPOSITORY) private readonly commentRepository: CommentRepository,
                @inject(TOKENS.POST_REPOSITORY) private readonly postRepository: PostRepository
            ) {}
    async createComment(data: Icomment) {
        if(!data.PostId){
            throw new AppError("PostId is required to create a comment", 400);
        }
        if(!data.UserId){
            throw new AppError("UserId is required to create a comment", 400);
        }
        if(!data.content){
            throw new AppError("Content is required to create a comment", 400);
        }
        const post = await this.postRepository.getPostById(data.PostId.toString());
        if(!post){
            throw new AppError("Post not found", 404);
        }
        return await this.commentRepository.createComment(data);
    }

    async getAllComments(postId:string) {
        const post = await this.postRepository.getPostById(postId);
        if(!post){
            throw new AppError("Post not found", 404);
        }
        return await this.commentRepository.getAllComments(postId);
    }

    async getCommentById(commentId:string) {
        return await this.commentRepository.getCommentById(commentId);
    }


    async updateComment(commentId:string, data:Partial<Icomment>,userId:string) {

        if(!commentId){
            throw new AppError("CommentId is required to update a comment", 400);
        }
        if(!data.content){
            throw new AppError("Content is required to create a comment", 400);
        }
        const commentToUpdate = await this.commentRepository.getCommentById(commentId);
        if(!commentToUpdate){
            throw new AppError("Comment not found", 404);
        }
        if(commentToUpdate.UserId.toString() !== userId){
            throw new AppError("You are not allowed to update", 403);
        }
        return await this.commentRepository.updateComment(commentId, data);
    }
    async deleteComment(commentId:string,userId:string) {
        
        if(!commentId){
            throw new AppError("CommentId is required to delete a comment", 400);
        }

        const commentToDelete = await this.commentRepository.getCommentById(commentId);
        if(!commentToDelete){
            throw new AppError("Comment not found", 404);
        }

        if(commentToDelete.UserId.toString() !== userId){
            throw new AppError("You are not allowed to delete this comment", 403);
        }

        return await this.commentRepository.deleteComment(commentId);
    }
}

