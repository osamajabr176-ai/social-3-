import {container} from "tsyringe";
import {userService} from "../../modules/user/user.service";
import {PostService} from "../../modules/post/post.service";
import {CommentService} from "../../modules/comment/comment..service";
import {UserRepository} from "../../modules/user/user.repository";
import {PostRepository} from "../../modules/post/post..repository";
import {CommentRepository} from "../../modules/comment/comment.repository";
import {userController} from "../../modules/user/user.controller";
import {PostController} from "../../modules/post/post.controller";
import {CommentController} from "../../modules/comment/comment.controller";
import {s3CloudProvider} from "../cloud/cloud.init";
import {cacheprovider} from "../../lib/cache/init";
import {NodemailerProvider} from "../../pkg/email/nodemailer";
import {firebaseProvider} from "../notification/init";
import {TOKENS} from "../../lib/di/token";
import { AuthService } from "../../modules/auth/service/auth.service";
import { AuthRepository } from "../../modules/auth/repository/auth.repository";
import { AuthController } from "../../modules/auth/controller/auth.controller";


//Services

container.registerSingleton(TOKENS.USER_SERVICE,userService);
container.registerSingleton(TOKENS.POST_SERVICE,PostService);
container.registerSingleton(TOKENS.COMMENT_SERVICE,CommentService);
container.registerSingleton(TOKENS.AUTH_SERVICE,AuthService);


// Repositories
container.registerSingleton(TOKENS.USER_REPOSITORY,UserRepository);
container.registerSingleton(TOKENS.POST_REPOSITORY,PostRepository);
container.registerSingleton(TOKENS.COMMENT_REPOSITORY,CommentRepository);
container.registerSingleton(TOKENS.AUTH_REPOSITORY,AuthRepository);


// Controllers
container.registerSingleton(TOKENS.USER_CONTROLLER,userController);
container.registerSingleton(TOKENS.POST_CONTROLLER,PostController);
container.registerSingleton(TOKENS.COMMENT_CONTROLLER,CommentController);
container.registerSingleton(TOKENS.AUTH_CONTROLLER,AuthController);


// Providers
container.registerInstance(TOKENS.S3_PROVIDER, s3CloudProvider);
container.registerInstance(TOKENS.CACHE_PROVIDER,cacheprovider);
container.registerInstance(TOKENS.EMAIL_PROVIDER, new NodemailerProvider());
container.registerInstance(TOKENS.FIREBASE_PROVIDER, firebaseProvider);


export default container;