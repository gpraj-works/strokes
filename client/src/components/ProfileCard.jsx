import propTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { NoProfile } from '../assets';
import { BiSolidEdit, BiPlusCircle, BiUserMinus } from 'react-icons/bi';
import {
	BsBriefcase,
	BsFacebook,
	BsInstagram,
	BsMoonStars,
	BsSun,
	BsTwitterX,
} from 'react-icons/bs';
import { RiShutDownLine } from 'react-icons/ri';
import { SlLocationPin } from 'react-icons/sl';
import Button from './Button';
import { UpdateProfile, UserLogin, UserLogout } from '../toolkit/slices/userSlice';
import { SetTheme } from '../toolkit/slices/themeSlice';
import { sendFriendRequest, unfriendUser } from '../utils/httpReq';
import moment from 'moment';

const ProfileCard = ({ user, showAccountActions = false, onFriendChange }) => {
	const { user: data } = useSelector((state) => state.user);
	const { theme } = useSelector((state) => state.theme);
	const dispatch = useDispatch();
	const isOwnProfile = Boolean(user?._id && user?._id === data?._id);
	const isFriend = Boolean(
		user?._id &&
			(data?.friends || []).some(
				(friend) =>
					(typeof friend === 'object' ? friend?._id : friend) === user._id
			)
	);

	const changeTheme = () => {
		dispatch(SetTheme(theme === 'dark' ? 'light' : 'dark'));
	};

	const handleAddFriend = async () => {
		const response = await sendFriendRequest(user?._id, data?.token);
		if (response?.status === true) {
			alert('Friend request sent!');
		} else {
			alert(response?.message || 'Unable to send friend request');
		}
	};

	const handleUnfriend = async () => {
		if (!confirm('Remove this friend?')) return;
		const response = await unfriendUser(user?._id, data?.token);
		if (response?.status === true && response?.user) {
			dispatch(UserLogin({ token: data?.token, ...response.user }));
			onFriendChange?.();
		} else {
			alert(response?.message || 'Unable to unfriend');
		}
	};
	return (
		<div className='w-full bg-primary flex flex-col items-center shadow-sm rounded-xl px-6 py-4'>
			<div className='w-full flex items-center justify-between border-b accent-border pb-4'>
				<Link to={'/profile/' + user?._id} className='flex gap-3'>
					<img
						src={user?.profileUrl ?? NoProfile}
						alt={user?.email}
						className='rounded-full w-10 h-10 object-cover'
					/>
					<div className='flex flex-col justify-center'>
						<p className='text-accent-white font-medium capitalize'>
							{user?.firstName} {user?.lastName}
						</p>
						<span className='text-accent-light text-sm'>
							{user?.profession ?? 'No Profession'}
						</span>
					</div>
				</Link>
				<div className='inline-flex items-center'>
					{isOwnProfile ? (
						showAccountActions && (
							<Button
								title={<BiSolidEdit size={20} />}
								style='text-strokes-700'
								onClick={() => dispatch(UpdateProfile(true))}
							/>
						)
					) : isFriend ? (
						<button
							type='button'
							title='Unfriend'
							aria-label='Unfriend'
							className='text-danger hover:opacity-80 transition-opacity outline-none'
							onClick={handleUnfriend}
						>
							<BiUserMinus size={22} />
						</button>
					) : (
						<button
							type='button'
							title='Add friend'
							aria-label='Add friend'
							className='text-strokes-700 hover:text-strokes-500 transition-colors outline-none'
							onClick={handleAddFriend}
						>
							<BiPlusCircle size={20} />
						</button>
					)}
				</div>
			</div>
			<div className='w-full flex flex-col justify-between gap-2 border-b accent-border py-4'>
				<button className='inline-flex gap-2 items-center'>
					<SlLocationPin className='text-accent-light text-lg font-bold' />
					<span className='text-accent-light'>
						{user?.location ?? 'Add location'}
					</span>
				</button>
				<button className='inline-flex gap-2 items-center'>
					<BsBriefcase className='text-accent-light text-lg' />
					<span className='text-accent-light'>
						{user?.profession ?? 'Add profession'}
					</span>
				</button>
			</div>
			<div className='w-full flex flex-col justify-between gap-2 border-b accent-border py-4'>
				<p className='text-lg text-accent-white font-semibold'>
					{user?.friends?.length} Friends
				</p>
				<div className='inline-flex items-center justify-between'>
					<span className='text-accent-light'>Who viewed your profile</span>
					<span className='text-accent-white text-lg'>
						{user?.views?.length}
					</span>
				</div>
				<span className='text-base text-strokes-700'>
					{user?.verified ? 'Verified account' : 'Not verified'}
				</span>
				<span className='text-sm text-accent-light'>
					Joined{' '}
					<span className='text-accent-white'>
						{moment(user?.createdAt).fromNow()}
					</span>
				</span>
			</div>
			<div className='w-full flex flex-col justify-between gap-2 pt-4'>
				<p className='text-lg text-accent-white font-semibold'>
					Connected accounts
				</p>
				<div className='inline-flex gap-2 items-center'>
					<BsInstagram className='text-accent-light' />
					<span className='text-accent-light'>Instagram</span>
				</div>
				<button className='inline-flex gap-2 items-center'>
					<BsFacebook className='text-accent-light' />
					<span className='text-accent-light'>Facebook</span>
				</button>
				<button className='inline-flex gap-2 items-center'>
					<BsTwitterX className='text-accent-light' />
					<span className='text-accent-light'>Twitter</span>
				</button>
			</div>
			{showAccountActions && isOwnProfile && (
				<div className='w-full flex flex-col gap-3 border-t accent-border pt-4 mt-4'>
					<button
						type='button'
						onClick={changeTheme}
						className='w-full inline-flex items-center gap-2 text-accent-white hover:text-strokes-700 transition-colors outline-none'
					>
						{theme === 'dark' ? <BsSun size={16} /> : <BsMoonStars size={16} />}
						<span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
					</button>
					<button
						type='button'
						onClick={() => dispatch(UserLogout())}
						className='w-full inline-flex items-center gap-2 text-danger hover:opacity-80 transition-opacity outline-none'
					>
						<RiShutDownLine size={16} />
						<span>Log out</span>
					</button>
				</div>
			)}
		</div>
	);
};

ProfileCard.propTypes = {
	user: propTypes.object,
	showAccountActions: propTypes.bool,
	onFriendChange: propTypes.func,
};

export default ProfileCard;
