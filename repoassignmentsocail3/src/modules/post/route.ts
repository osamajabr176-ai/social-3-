import {Router} from "express";
import { PostController } from "./post.controller";
import  {authGuard}  from "../../lib/middleware/authGuard";
import {uploadPic} from "../../lib/middleware/uploadPic";
import { TOKENS } from "../../lib/di/token";
import container from "../../lib/di/container";

const postRouter = Router();
const postController = container.resolve<PostController>(TOKENS.POST_CONTROLLER);
postRouter.post("/create", authGuard,uploadPic, postController.createPost);
postRouter.get("/get-post-by-id/:id",postController.getPostById);
postRouter.get("/all-posts",authGuard,postController.getAllPosts);
postRouter.delete("/delete/:id",authGuard,postController.deletePost);
postRouter.put("/update/:id",authGuard,postController.updatePost);

export default postRouter;