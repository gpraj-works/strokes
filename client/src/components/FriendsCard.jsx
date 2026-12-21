import propTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { BiUserMinus } from 'react-icons/bi';
import { NoProfile } from '../assets';

const FriendsCard = ({ friends, onUnfriend }) => {
	const populatedFriends = (friends || []).filter(
		(friend) => friend && typeof friend === 'object' && friend._id
	);

	return (
		<div className='w-full bg-primary flex flex-col items-center shadow-sm rounded-xl px-6 py-4'>
			<div className='w-full flex items-center justify-between border-b accent-border pb-2 text-accent-white'>
				<span>Friends</span>
				<span>{populatedFriends.length}</span>
			</div>
			<div className='w-full flex flex-col gap-4 pt-4'>
				{populatedFriends.length > 0 ? (
					populatedFriends.map((friend, index) => (
						<div
							key={friend._id ?? index}
							className='flex items-center justify-between gap-2'
						>
							<Link
								to={'/profile/' + friend._id}
								className='flex gap-3 min-w-0 flex-1'
							>
								<img
									src={friend?.profileUrl ?? NoProfile}
									alt={`${friend?.firstName || ''} ${friend?.lastName || ''}`.trim()}
									className='rounded-full w-10 h-10 object-cover shrink-0'
								/>
								<div className='flex flex-col justify-center min-w-0'>
									<p className='text-accent-white font-medium capitalize truncate'>
										{friend?.firstName} {friend?.lastName}
									</p>
									<span className='text-accent-light text-sm truncate'>
										{friend?.profession ?? 'No Profession'}
									</span>
								</div>
							</Link>
							{onUnfriend && (
								<button
									type='button'
									onClick={() => onUnfriend(friend._id)}
									title='Unfriend'
									aria-label='Unfriend'
									className='text-danger hover:opacity-80 transition-opacity p-1 outline-none shrink-0'
								>
									<BiUserMinus size={20} />
								</button>
							)}
						</div>
					))
				) : (
					<p className='text-sm text-accent-light'>No friends yet</p>
				)}
			</div>
		</div>
	);
};

FriendsCard.propTypes = {
	friends: propTypes.array,
	onUnfriend: propTypes.func,
};

export default FriendsCard;
