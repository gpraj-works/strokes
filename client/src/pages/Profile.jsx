import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { EditProfile, FriendsCard, Loading, PostCard, ProfileCard, TopBar } from '../components'; //prettier-ignore
import { useEffect, useState } from 'react';
import {
	deletePost,
	fetchPosts,
	getUserInfo,
	likePost,
	unfriendUser,
} from '../utils/httpReq';
import { UserLogin } from '../toolkit/slices/userSlice';

const Profile = () => {
	const { id } = useParams();
	const dispatch = useDispatch();
	const { user, edit } = useSelector((state) => state.user);
	const { posts } = useSelector((state) => state.posts);
	const [userInfo, setUserInfo] = useState(user);
	const [loading, setLoading] = useState(false);

	const uri = '/posts/get-user-post/' + id;

	const getUser = async () => {
		const response = await getUserInfo({ token: user?.token, id });
		setUserInfo(response);
	};

	const getPosts = async () => {
		await fetchPosts(user?.token, dispatch, uri);
		setLoading(false);
	};

	const handleDelete = async (id) => {
		const isDelete = confirm('Are you sure?');
		if (!isDelete) return;
		await deletePost(id, user?.token);
		await getPosts();
	};

	const handleLikePost = async (uri) => {
		await likePost({ uri, token: user?.token });
		await getPosts();
	};

	const handleUnfriend = async (friendId) => {
		if (!confirm('Remove this friend?')) return;
		const response = await unfriendUser(friendId, user?.token);
		if (response?.status === true && response?.user) {
			dispatch(UserLogin({ token: user?.token, ...response.user }));
		} else {
			alert(response?.message || 'Unable to unfriend');
		}
	};

	const isOwnProfile = !id || id === user?._id;

	useEffect(() => {
		setLoading(true);
		getUser();
		getPosts();
	}, [id]);

	useEffect(() => {
		if (id === user?._id && user) {
			setUserInfo(user);
		}
	}, [user, id]);

	return (
		<>
			<div className='home w-full px-0 lg:px-10 pb-12 2xl:px-40 bg-dark h-screen overflow-hidden'>
				<TopBar />
				<div className='w-full flex gap-2 lg:gap-4 pt-5 pb-10 h-full'>
					<div className='hidden w-1/3 lg:w-1/4 h-full md:flex flex-col gap-3 overflow-y-auto'>
						<ProfileCard
							user={userInfo}
							showAccountActions
							onFriendChange={getUser}
						/>
						<div className='block lg:hidden'>
							<FriendsCard
								friends={userInfo?.friends}
								onUnfriend={isOwnProfile ? handleUnfriend : undefined}
							/>
						</div>
					</div>

					<div className='flex-1 h-full px-4 flex flex-col gap-6 overflow-y-auto'>
						<div className='md:hidden flex flex-col gap-3'>
							<ProfileCard
								user={userInfo}
								showAccountActions
								onFriendChange={getUser}
							/>
							<FriendsCard
								friends={userInfo?.friends}
								onUnfriend={isOwnProfile ? handleUnfriend : undefined}
							/>
						</div>
						{loading && <Loading />}
						{posts?.length > 0 ? (
							posts?.map((post) => (
								<PostCard
									post={post}
									key={post?._id}
									user={user}
									deletePost={() => handleDelete(post?._id)}
									likePost={handleLikePost}
								/>
							))
						) : (
							<div className='flex w-full h-full items-center justify-center'>
								<p className='text-lg text-ascent-2'>No Post Available</p>
							</div>
						)}
					</div>

					<div className='hidden w-1/4 h-full lg:flex flex-col gap-8 overflow-y-auto'>
						<FriendsCard
							friends={userInfo?.friends}
							onUnfriend={isOwnProfile ? handleUnfriend : undefined}
						/>
					</div>
				</div>
			</div>
			{edit && <EditProfile />}
		</>
	);
};

export default Profile;
