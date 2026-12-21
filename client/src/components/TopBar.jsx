import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { Button, Logo, TextInput } from '../components';
import { useForm } from 'react-hook-form';
import { IoSearch } from 'react-icons/io5';
import { BsHouseDoor } from 'react-icons/bs';
import { NoProfile } from '../assets';
import { fetchPosts, searchUsers } from '../utils/httpReq';

const TopBar = () => {
	const { user } = useSelector((state) => state.user);
	const dispatch = useDispatch();
	const { pathname } = useLocation();
	const { register, handleSubmit, watch } = useForm();
	const [people, setPeople] = useState([]);
	const [searching, setSearching] = useState(false);
	const [showResults, setShowResults] = useState(false);
	const [postSearchActive, setPostSearchActive] = useState(false);
	const searchRef = useRef(null);
	const requestIdRef = useRef(0);

	const searchValue = watch('search') ?? '';

	const runPeopleSearch = async (term) => {
		const trimmed = term.trim();
		if (!trimmed) {
			setPeople([]);
			setSearching(false);
			setShowResults(false);
			return;
		}

		const reqId = ++requestIdRef.current;
		setSearching(true);
		setShowResults(true);
		const results = await searchUsers(user?.token, trimmed);
		if (reqId === requestIdRef.current) {
			setPeople(results);
			setSearching(false);
		}
	};

	useEffect(() => {
		const trimmed = searchValue.trim();
		if (!trimmed) {
			requestIdRef.current += 1;
			setPeople([]);
			setSearching(false);
			setShowResults(false);
			if (postSearchActive && pathname === '/') {
				setPostSearchActive(false);
				fetchPosts(user?.token, dispatch, '', {});
			}
			return;
		}

		const timer = setTimeout(() => {
			runPeopleSearch(trimmed);
		}, 300);

		return () => clearTimeout(timer);
	}, [searchValue]);

	useEffect(() => {
		const handleClickOutside = (e) => {
			if (searchRef.current && !searchRef.current.contains(e.target)) {
				setShowResults(false);
			}
		};
		const handleKeyDown = (e) => {
			if (e.key === 'Escape') {
				setShowResults(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	const onSearch = async (data) => {
		const trimmed = (data?.search || '').trim();
		if (!trimmed) return;
		const tasks = [runPeopleSearch(trimmed)];
		if (pathname === '/') {
			setPostSearchActive(true);
			tasks.push(fetchPosts(user?.token, dispatch, '', { search: trimmed }));
		}
		await Promise.all(tasks);
	};

	return (
		<div className='topbar w-full flex items-center justify-between py-2 px-6 bg-primary rounded-xl mt-2'>
			<div className='w-4/6 flex gap-1 items-center'>
				<Link to='/' className='flex gap-1 items-center'>
					<Logo className='w-10' />
					<span className='text-3xl text-strokes-700 font-semibold hidden md:block'>
						Strokes
					</span>
				</Link>
			</div>
			<div ref={searchRef} className='relative mx-2 w-full hidden lg:block'>
				<form
					className='items-center justify-center w-full flex'
					encType='multipart/form-data'
					onSubmit={handleSubmit(onSearch)}
				>
					<TextInput
						name='search'
						placeholder='Search people or posts...'
						register={register('search', {
							required: 'Please type something...',
						})}
						styles='w-full rounded-l-full mb-2 border-r-0'
					/>
					<Button
						title={<IoSearch size={16} />}
						type='submit'
						style='inline-flex justify-center rounded-r-full bg-strokes-700 hover:bg-strokes-500 p-2.5 text-sm font-medium text-white border border-l-0 border-strokes-500 outline-none'
					/>
				</form>
				{showResults && searchValue.trim() && (
					<div className='absolute left-0 right-0 top-full z-50 mt-1 rounded-xl bg-primary border accent-border shadow-lg max-h-80 overflow-y-auto'>
						{searching ? (
							<p className='px-4 py-3 text-sm text-accent-light'>
								Searching...
							</p>
						) : people.length > 0 ? (
							people.map((person) => (
								<Link
									key={person._id}
									to={'/profile/' + person._id}
									onClick={() => setShowResults(false)}
									className='flex items-center gap-3 px-4 py-2.5 hover:bg-secondary transition-colors'
								>
									<img
										src={person?.profileUrl ?? NoProfile}
										alt={`${person?.firstName || ''} ${person?.lastName || ''}`.trim()}
										className='rounded-full w-9 h-9 object-cover'
									/>
									<div className='flex flex-col min-w-0'>
										<p className='text-sm text-accent-white font-medium capitalize truncate'>
											{person?.firstName} {person?.lastName}
										</p>
										<span className='text-xs text-accent-light truncate'>
											{person?.profession || person?.location || 'Strokes user'}
										</span>
									</div>
								</Link>
							))
						) : (
							<p className='px-4 py-3 text-sm text-accent-light'>
								No people found
							</p>
						)}
					</div>
				)}
			</div>
			<div className='flex gap-3 items-center justify-end w-4/6'>
				<Link
					to='/'
					title='Home'
					aria-label='Home'
					className='inline-flex justify-center rounded-full bg-strokes-700 hover:bg-strokes-500 p-3 text-sm font-medium text-white outline-none'
				>
					<BsHouseDoor size={16} />
				</Link>
				<Link
					to={'/profile/' + user?._id}
					title='Profile'
					aria-label='Profile'
					className='inline-flex justify-center rounded-full outline-none ring-2 ring-strokes-700 hover:ring-strokes-500 overflow-hidden w-10 h-10 shrink-0'
				>
					<img
						src={user?.profileUrl ?? NoProfile}
						alt={`${user?.firstName || ''} ${user?.lastName || ''}`.trim() || 'Profile'}
						className='w-full h-full object-cover'
					/>
				</Link>
			</div>
		</div>
	);
};

export default TopBar;
