import { Router } from "express";
import { CommentController } from "./comment.controller";
import { authGuard } from "../../lib/middleware/authGuard";
import { TOKENS } from "../../lib/di/token";
import container from "../../lib/di/container";

const commentRouter = Router();
const commentController = container.resolve<CommentController>(TOKENS.COMMENT_CONTROLLER);

commentRouter.post("/create", authGuard, commentController.createComment);
commentRouter.get("/get-comment-by-id/:id",commentController.getCommentById);
commentRouter.get("/all-comments/:id",authGuard,commentController.getAllComments);
commentRouter.delete("/delete/:id",authGuard,commentController.deleteComment);
commentRouter.put("/update/:id",authGuard,commentController.updateComment);


export default commentRouter;