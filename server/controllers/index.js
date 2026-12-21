import {
	verifyEmail,
	requestPasswordReset,
	resetPassword,
	changePassword,
	userById,
	updateUser,
	friendRequest,
	getFriendRequest,
	acceptRequest,
	profileViews,
	suggestedFriends,
	searchUsers,
	unfriend,
} from './userController.js';
import {
	createPost,
	getAllPosts,
	postById,
	getUserPost,
	getComments,
	likePost,
	likePostComment,
	postComment,
	replyPostComment,
	deletePost,
} from './postController.js';
import { register, login } from './authController.js';

// user-controller
export {
	requestPasswordReset,
	verifyEmail,
	resetPassword,
	changePassword,
	userById,
	updateUser,
	friendRequest,
	getFriendRequest,
	acceptRequest,
	profileViews,
	suggestedFriends,
	searchUsers,
	unfriend,
};

// post-controller
export {
	createPost,
	getAllPosts,
	postById,
	getUserPost,
	getComments,
	likePost,
	likePostComment,
	postComment,
	replyPostComment,
	deletePost,
};

// auth-controller
export { register, login };
