import mongoose from 'mongoose';
import { env } from './config/envConfig.js';
import Users from './models/userModel.js';
import Posts from './models/postModel.js';
import Comments from './models/commentModel.js';
import FriendRequest from './models/friendRequest.js';
import { hashString } from './utils/tokenUtils.js';

const DEFAULT_PASSWORD = 'Password@123';

const SAMPLE_IMAGES = {
	dogs: 'https://res.cloudinary.com/djs3wu5bg/image/upload/v1683874455/samples/animals/three-dogs.jpg',
	bike: 'https://res.cloudinary.com/djs3wu5bg/image/upload/v1683874453/samples/bike.jpg',
	group: 'https://res.cloudinary.com/djs3wu5bg/image/upload/v1683874458/samples/imagecon-group.jpg',
	bag: 'https://res.cloudinary.com/djs3wu5bg/image/upload/v1683874457/samples/ecommerce/leather-bag-gray.jpg',
	sample: 'https://res.cloudinary.com/djs3wu5bg/image/upload/v1683874470/cld-sample.jpg',
	hoodie: 'https://res.cloudinary.com/djs3wu5bg/image/upload/v1683874454/samples/people/boy-snow-hoodie.jpg',
};

const seedUsersData = [
	{
		key: 'alex',
		firstName: 'Alex',
		lastName: 'Rivera',
		email: 'alex@strokes.dev',
		location: 'Bengaluru, India',
		profession: 'Software Engineer',
		profileUrl: SAMPLE_IMAGES.hoodie,
		verified: true,
	},
	{
		key: 'maya',
		firstName: 'Maya',
		lastName: 'Lin',
		email: 'maya@strokes.dev',
		location: 'Mumbai, India',
		profession: 'Product Designer',
		profileUrl: SAMPLE_IMAGES.sample,
		verified: true,
	},
	{
		key: 'sam',
		firstName: 'Sam',
		lastName: 'Patel',
		email: 'sam@strokes.dev',
		location: 'Chennai, India',
		profession: 'Full-Stack Developer',
		profileUrl: SAMPLE_IMAGES.bike,
		verified: true,
	},
	{
		key: 'jordan',
		firstName: 'Jordan',
		lastName: 'Lee',
		email: 'jordan@strokes.dev',
		location: 'Austin, USA',
		profession: 'Photographer',
		profileUrl: SAMPLE_IMAGES.group,
		verified: true,
	},
	{
		key: 'priya',
		firstName: 'Priya',
		lastName: 'Sharma',
		email: 'priya@strokes.dev',
		location: 'Hyderabad, India',
		profession: 'Frontend Engineer',
		profileUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
		verified: true,
	},
	{
		key: 'marcus',
		firstName: 'Marcus',
		lastName: 'Chen',
		email: 'marcus@strokes.dev',
		location: 'San Francisco, USA',
		profession: 'Backend Architect',
		profileUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
		verified: true,
	},
	{
		key: 'sofia',
		firstName: 'Sofia',
		lastName: 'Gomez',
		email: 'sofia@strokes.dev',
		location: 'Madrid, Spain',
		profession: 'UX Researcher',
		profileUrl: 'https://randomuser.me/api/portraits/women/65.jpg',
		verified: true,
	},
	{
		key: 'liam',
		firstName: 'Liam',
		lastName: 'OConnor',
		email: 'liam@strokes.dev',
		location: 'Dublin, Ireland',
		profession: 'DevOps Engineer',
		profileUrl: 'https://randomuser.me/api/portraits/men/46.jpg',
		verified: true,
	},
	{
		key: 'ananya',
		firstName: 'Ananya',
		lastName: 'Nair',
		email: 'ananya@strokes.dev',
		location: 'Kochi, India',
		profession: 'Mobile Developer',
		profileUrl: 'https://randomuser.me/api/portraits/women/17.jpg',
		verified: true,
	},
	{
		key: 'david',
		firstName: 'David',
		lastName: 'Kim',
		email: 'david@strokes.dev',
		location: 'Seoul, South Korea',
		profession: 'Product Manager',
		profileUrl: 'https://randomuser.me/api/portraits/men/22.jpg',
		verified: true,
	},
	{
		key: 'elena',
		firstName: 'Elena',
		lastName: 'Popova',
		email: 'elena@strokes.dev',
		location: 'Berlin, Germany',
		profession: 'Data Scientist',
		profileUrl: 'https://randomuser.me/api/portraits/women/29.jpg',
		verified: true,
	},
	{
		key: 'noah',
		firstName: 'Noah',
		lastName: 'Williams',
		email: 'noah@strokes.dev',
		location: 'Toronto, Canada',
		profession: 'UI Engineer',
		profileUrl: 'https://randomuser.me/api/portraits/men/15.jpg',
		verified: true,
	},
	{
		key: 'zara',
		firstName: 'Zara',
		lastName: 'Hassan',
		email: 'zara@strokes.dev',
		location: 'London, UK',
		profession: 'Content Strategist',
		profileUrl: 'https://randomuser.me/api/portraits/women/52.jpg',
		verified: true,
	},
	{
		key: 'ethan',
		firstName: 'Ethan',
		lastName: 'Brooks',
		email: 'ethan@strokes.dev',
		location: 'Seattle, USA',
		profession: 'Cloud Engineer',
		profileUrl: 'https://randomuser.me/api/portraits/men/54.jpg',
		verified: true,
	},
	{
		key: 'meera',
		firstName: 'Meera',
		lastName: 'Iyer',
		email: 'meera@strokes.dev',
		location: 'Pune, India',
		profession: 'QA Lead',
		profileUrl: 'https://randomuser.me/api/portraits/women/63.jpg',
		verified: true,
	},
	{
		key: 'lucas',
		firstName: 'Lucas',
		lastName: 'Silva',
		email: 'lucas@strokes.dev',
		location: 'Sao Paulo, Brazil',
		profession: 'Creative Director',
		profileUrl: 'https://randomuser.me/api/portraits/men/61.jpg',
		verified: true,
	},
	{
		key: 'hana',
		firstName: 'Hana',
		lastName: 'Sato',
		email: 'hana@strokes.dev',
		location: 'Tokyo, Japan',
		profession: 'Illustrator',
		profileUrl: 'https://randomuser.me/api/portraits/women/38.jpg',
		verified: true,
	},
	{
		key: 'omar',
		firstName: 'Omar',
		lastName: 'Farooq',
		email: 'omar@strokes.dev',
		location: 'Dubai, UAE',
		profession: 'Solutions Architect',
		profileUrl: 'https://randomuser.me/api/portraits/men/73.jpg',
		verified: true,
	},
	{
		key: 'chloe',
		firstName: 'Chloe',
		lastName: 'Martin',
		email: 'chloe@strokes.dev',
		location: 'Paris, France',
		profession: 'Brand Designer',
		profileUrl: 'https://randomuser.me/api/portraits/women/24.jpg',
		verified: true,
	},
	{
		key: 'rohan',
		firstName: 'Rohan',
		lastName: 'Kulkarni',
		email: 'rohan@strokes.dev',
		location: 'Bengaluru, India',
		profession: 'Security Engineer',
		profileUrl: 'https://randomuser.me/api/portraits/men/36.jpg',
		verified: true,
	},
	{
		key: 'isabella',
		firstName: 'Isabella',
		lastName: 'Rossi',
		email: 'isabella@strokes.dev',
		location: 'Milan, Italy',
		profession: 'Visual Designer',
		profileUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
		verified: true,
	},
	{
		key: 'daniel',
		firstName: 'Daniel',
		lastName: 'Mensah',
		email: 'daniel@strokes.dev',
		location: 'Accra, Ghana',
		profession: 'Software Developer',
		profileUrl: 'https://randomuser.me/api/portraits/men/67.jpg',
		verified: true,
	},
	{
		key: 'tara',
		firstName: 'Tara',
		lastName: 'Singh',
		email: 'tara@strokes.dev',
		location: 'New Delhi, India',
		profession: 'Developer Advocate',
		profileUrl: 'https://randomuser.me/api/portraits/women/71.jpg',
		verified: true,
	},
	{
		key: 'ben',
		firstName: 'Ben',
		lastName: 'Carter',
		email: 'ben@strokes.dev',
		location: 'Melbourne, Australia',
		profession: 'Tech Writer',
		profileUrl: 'https://randomuser.me/api/portraits/men/83.jpg',
		verified: true,
	},
	{
		key: 'nina',
		firstName: 'Nina',
		lastName: 'Kowalski',
		email: 'nina@strokes.dev',
		location: 'Warsaw, Poland',
		profession: 'ML Engineer',
		profileUrl: 'https://randomuser.me/api/portraits/women/49.jpg',
		verified: true,
	},
];

// Bidirectional friendships across the 25 users.
// Alex has 8 friends so 16 users remain available for friend suggestions/requests.
const friendPairs = [
	['alex', 'maya'],
	['alex', 'jordan'],
	['alex', 'priya'],
	['alex', 'marcus'],
	['alex', 'sofia'],
	['alex', 'liam'],
	['alex', 'ananya'],
	['alex', 'david'],
	['maya', 'sofia'],
	['maya', 'chloe'],
	['maya', 'hana'],
	['maya', 'isabella'],
	['maya', 'lucas'],
	['sam', 'priya'],
	['sam', 'marcus'],
	['sam', 'rohan'],
	['sam', 'ethan'],
	['jordan', 'lucas'],
	['jordan', 'chloe'],
	['jordan', 'ben'],
	['priya', 'ananya'],
	['priya', 'meera'],
	['priya', 'tara'],
	['marcus', 'liam'],
	['marcus', 'omar'],
	['marcus', 'ethan'],
	['sofia', 'isabella'],
	['sofia', 'zara'],
	['liam', 'ethan'],
	['liam', 'daniel'],
	['ananya', 'meera'],
	['david', 'omar'],
	['david', 'zara'],
	['david', 'tara'],
	['elena', 'nina'],
	['elena', 'omar'],
	['noah', 'priya'],
	['noah', 'chloe'],
	['zara', 'ben'],
	['meera', 'rohan'],
	['hana', 'isabella'],
	['rohan', 'nina'],
	['daniel', 'ben'],
	['tara', 'nina'],
];

// Pending friend requests (first 5 appear in Alex's Friend Requests panel on login)
const pendingRequests = [
	['sam', 'alex'],
	['elena', 'alex'],
	['noah', 'alex'],
	['zara', 'alex'],
	['rohan', 'alex'],
	['daniel', 'priya'],
	['nina', 'marcus'],
	['ben', 'maya'],
	['tara', 'sofia'],
	['hana', 'jordan'],
];

const profileViewMap = {
	alex: ['maya', 'sam', 'jordan', 'priya', 'marcus', 'sofia', 'liam', 'ananya', 'david', 'elena', 'noah', 'zara'],
	maya: ['alex', 'sofia', 'chloe', 'hana', 'isabella', 'lucas', 'ben'],
	sam: ['alex', 'priya', 'marcus', 'rohan'],
	jordan: ['alex', 'lucas', 'chloe', 'hana'],
	priya: ['alex', 'sam', 'ananya', 'meera', 'tara'],
	marcus: ['alex', 'liam', 'omar', 'ethan'],
};

async function upsertUser(data, hashedPassword) {
	const { key, ...userData } = data;
	const existing = await Users.findOne({ email: userData.email });
	if (existing) return existing;
	return Users.create({ ...userData, password: hashedPassword });
}

async function addFriendPair(a, b) {
	await Users.updateOne({ _id: a._id }, { $addToSet: { friends: b._id } });
	await Users.updateOne({ _id: b._id }, { $addToSet: { friends: a._id } });
}

async function addProfileViews(user, viewerIds) {
	if (!viewerIds.length) return;
	await Users.updateOne(
		{ _id: user._id },
		{ $addToSet: { views: { $each: viewerIds } } }
	);
}

async function upsertPost({ userId, description, image, likes }) {
	const existing = await Posts.findOne({ userId, description });
	if (existing) return existing;
	return Posts.create({ userId, description, image, likes });
}

async function upsertComment({ post, user, comment, likes, replies = [] }) {
	const existing = await Comments.findOne({
		postId: post._id,
		userId: user._id,
		comment,
	});
	if (existing) return existing;

	const created = await Comments.create({
		postId: post._id,
		userId: user._id,
		comment,
		from: `${user.firstName} ${user.lastName}`,
		likes,
		replies,
	});

	if (!post.comments.some((id) => id.equals(created._id))) {
		post.comments.push(created._id);
		await post.save();
	}

	return created;
}

async function upsertFriendRequest(requestFrom, requestTo) {
	const existing = await FriendRequest.findOne({
		requestFrom: requestFrom._id,
		requestTo: requestTo._id,
	});
	if (existing) return existing;
	return FriendRequest.create({
		requestFrom: requestFrom._id,
		requestTo: requestTo._id,
		requestStatus: 'Pending',
	});
}

async function seed() {
	if (!env.conn) {
		throw new Error('MONGO_URI is not set in server/.env');
	}

	await mongoose.connect(env.conn);
	console.log(`Connected to database: ${mongoose.connection.name}`);

	const hashedPassword = await hashString(DEFAULT_PASSWORD);

	const userEntries = await Promise.all(
		seedUsersData.map(async (data) => [data.key, await upsertUser(data, hashedPassword)])
	);
	const u = Object.fromEntries(userEntries);

	// Connect friendships cleanly with $addToSet (idempotent, no save races)
	for (const [keyA, keyB] of friendPairs) {
		await addFriendPair(u[keyA], u[keyB]);
	}

	// Populate profile views
	for (const [targetKey, viewerKeys] of Object.entries(profileViewMap)) {
		await addProfileViews(
			u[targetKey],
			viewerKeys.map((k) => u[k]._id.toString())
		);
	}

	// Seed pending friend requests
	for (const [fromKey, toKey] of pendingRequests) {
		await upsertFriendRequest(u[fromKey], u[toKey]);
	}

	const likeIds = (...keys) => keys.map((k) => u[k]._id.toString());

	const postDefinitions = [
		{
			key: 'welcomePost',
			user: 'alex',
			description: 'Hello Strokes! Excited to share updates and photos here.',
			image: SAMPLE_IMAGES.dogs,
			likes: likeIds('maya', 'sam', 'priya', 'marcus', 'sofia', 'ananya'),
		},
		{
			key: 'designPost',
			user: 'maya',
			description:
				'Wrapping up a new design system sprint today. Clean typography makes everything feel effortless.',
			likes: likeIds('alex', 'sofia', 'chloe', 'hana', 'isabella'),
		},
		{
			key: 'ridePost',
			user: 'sam',
			description: 'Weekend ride before diving back into API refactors.',
			image: SAMPLE_IMAGES.bike,
			likes: likeIds('alex', 'jordan', 'priya', 'rohan'),
		},
		{
			key: 'crewPost',
			user: 'jordan',
			description: 'Caught up with the crew earlier this week—great energy all around!',
			image: SAMPLE_IMAGES.group,
			likes: likeIds('maya', 'lucas', 'chloe', 'ben', 'alex'),
		},
		{
			key: 'priyaPost',
			user: 'priya',
			description:
				'Cut our bundle size by 38% today with route-level code splitting and lazy loading. Small wins add up!',
			likes: likeIds('alex', 'sam', 'marcus', 'ananya', 'meera', 'tara', 'noah'),
		},
		{
			key: 'marcusPost',
			user: 'marcus',
			description:
				'Just published notes on idempotent background jobs and retry backoff strategies. Happy to share if anyone is building queues right now.',
			likes: likeIds('alex', 'liam', 'ethan', 'omar', 'sam'),
		},
		{
			key: 'sofiaPost',
			user: 'sofia',
			description:
				'Five quick usability sessions caught three navigation issues we missed in design review. Always talk to users early.',
			likes: likeIds('maya', 'alex', 'david', 'zara', 'isabella'),
		},
		{
			key: 'liamPost',
			user: 'liam',
			description:
				'Finally moved our staging deployments to preview environments per PR. Code reviews feel twice as fast now.',
			likes: likeIds('alex', 'marcus', 'ethan', 'daniel'),
		},
		{
			key: 'ananyaPost',
			user: 'ananya',
			description:
				'Morning coffee and a fresh build passing on both iOS and Android on the first try. Best feeling of the week.',
			likes: likeIds('alex', 'priya', 'meera', 'maya'),
		},
		{
			key: 'davidPost',
			user: 'david',
			description:
				'Shipping a smaller scope on time beats shipping a giant roadmap six months late. Keeping our Q4 goals laser-focused.',
			likes: likeIds('alex', 'omar', 'zara', 'tara', 'sofia'),
		},
		{
			key: 'elenaPost',
			user: 'elena',
			description:
				'Experimented with feature drift alerts on our recommendation pipeline—caught an upstream schema change in under 10 minutes.',
			likes: likeIds('nina', 'omar', 'marcus', 'alex'),
		},
		{
			key: 'noahPost',
			user: 'noah',
			description:
				'Dark mode contrast check reminder: muted gray text looks sleek on your monitor until someone checks it outdoors.',
			likes: likeIds('chloe', 'maya', 'priya', 'alex'),
		},
		{
			key: 'zaraPost',
			user: 'zara',
			description:
				'Working on a new community spotlight series highlighting indie builders and designers. Drop your favorite projects below!',
			likes: likeIds('david', 'sofia', 'ben', 'tara', 'alex'),
		},
		{
			key: 'ethanPost',
			user: 'ethan',
			description:
				'Early morning walk before spinning up the new cluster. Stepping away from the screen really clears up tricky bugs.',
			image: SAMPLE_IMAGES.bag,
			likes: likeIds('liam', 'marcus', 'sam'),
		},
		{
			key: 'meeraPost',
			user: 'meera',
			description:
				'Automated our regression suite for the core signup and checkout flows. Friday releases just got a lot calmer.',
			likes: likeIds('priya', 'ananya', 'rohan'),
		},
		{
			key: 'lucasPost',
			user: 'lucas',
			description:
				'Behind the scenes from our studio shoot this afternoon. Loving the natural light and warm tones.',
			image: SAMPLE_IMAGES.sample,
			likes: likeIds('maya', 'jordan', 'isabella', 'chloe'),
		},
		{
			key: 'hanaPost',
			user: 'hana',
			description:
				'Sketching out a playful icon set for our next release. Keeping every stroke consistent at 16px is always a fun puzzle.',
			likes: likeIds('maya', 'isabella', 'chloe', 'sofia'),
		},
		{
			key: 'omarPost',
			user: 'omar',
			description:
				'Good architecture documentation is basically a love letter to the next engineer joining your team.',
			likes: likeIds('marcus', 'david', 'elena', 'rohan'),
		},
		{
			key: 'chloePost',
			user: 'chloe',
			description:
				'Refreshed our color palette and brand guidelines for winter. Subtle shifts make the whole product feel cohesive.',
			likes: likeIds('maya', 'jordan', 'hana', 'noah'),
		},
		{
			key: 'rohanPost',
			user: 'rohan',
			description:
				'Friendly reminder to rotate old API keys and turn on 2FA everywhere. Security hygiene never goes out of style.',
			likes: likeIds('sam', 'meera', 'omar', 'nina', 'alex'),
		},
		{
			key: 'taraPost',
			user: 'tara',
			description:
				'Hosting a casual meetup for developers and designers this Saturday! Great demos, coffee, and zero boring slide decks.',
			image: SAMPLE_IMAGES.group,
			likes: likeIds('priya', 'david', 'zara', 'nina', 'alex'),
		},
		{
			key: 'ninaPost',
			user: 'nina',
			description:
				'Swapped a heavy model for a distilled version and cut inference latency in half without losing noticeable quality.',
			likes: likeIds('elena', 'rohan', 'tara', 'marcus'),
		},
	];

	const p = {};
	for (const def of postDefinitions) {
		p[def.key] = await upsertPost({
			userId: u[def.user]._id,
			description: def.description,
			image: def.image,
			likes: def.likes,
		});
	}

	const makeReply = (fromKey, replyAtKey, comment, likes = []) => ({
		userId: u[fromKey]._id,
		from: `${u[fromKey].firstName} ${u[fromKey].lastName}`,
		replyAt: `${u[replyAtKey].firstName} ${u[replyAtKey].lastName}`,
		comment,
		created_At: new Date(),
		updated_At: new Date(),
		likes,
	});

	const commentDefinitions = [
		{
			post: 'welcomePost',
			user: 'maya',
			comment: 'Welcome! Those dogs are adorable.',
			likes: likeIds('alex'),
			replies: [makeReply('alex', 'maya', 'Thanks Maya!')],
		},
		{
			post: 'welcomePost',
			user: 'priya',
			comment: 'Great to see you on Strokes, Alex!',
			likes: likeIds('alex', 'maya'),
		},
		{
			post: 'designPost',
			user: 'alex',
			comment: 'Cannot wait to try out the updated components!',
			likes: likeIds('maya'),
		},
		{
			post: 'designPost',
			user: 'chloe',
			comment: 'The spacing and type scale look super crisp.',
			likes: likeIds('maya', 'sofia'),
			replies: [makeReply('maya', 'chloe', 'Appreciate it! Took a few iterations to nail.')],
		},
		{
			post: 'ridePost',
			user: 'alex',
			comment: 'That route looks awesome—we should ride together sometime!',
			likes: likeIds('sam'),
		},
		{
			post: 'crewPost',
			user: 'lucas',
			comment: 'Such a fun afternoon. Let us do this again soon!',
			likes: likeIds('jordan', 'maya'),
		},
		{
			post: 'priyaPost',
			user: 'marcus',
			comment: '38% is huge! What was the biggest contributor?',
			likes: likeIds('priya'),
			replies: [
				makeReply(
					'priya',
					'marcus',
					'Charting library and an unused locale bundle—switching to dynamic imports helped a ton.'
				),
			],
		},
		{
			post: 'priyaPost',
			user: 'alex',
			comment: 'Nice win! Users on mobile are going to love the faster load time.',
			likes: likeIds('priya', 'ananya'),
		},
		{
			post: 'marcusPost',
			user: 'liam',
			comment: 'Would love to read that write-up—we are tuning retry policies this week.',
			likes: likeIds('marcus'),
		},
		{
			post: 'sofiaPost',
			user: 'david',
			comment: 'Best ROI in product development right there.',
			likes: likeIds('sofia', 'maya'),
		},
		{
			post: 'liamPost',
			user: 'ethan',
			comment: 'Preview URLs are a total game changer for async teams.',
			likes: likeIds('liam', 'alex'),
		},
		{
			post: 'ananyaPost',
			user: 'meera',
			comment: 'Double green builds on the first try? Frame that screenshot!',
			likes: likeIds('ananya', 'priya'),
		},
		{
			post: 'davidPost',
			user: 'tara',
			comment: 'Totally agree—tight scope builds momentum fast.',
			likes: likeIds('david'),
		},
		{
			post: 'elenaPost',
			user: 'nina',
			comment: 'Drift monitoring has saved us so many headaches too.',
			likes: likeIds('elena'),
		},
		{
			post: 'noahPost',
			user: 'maya',
			comment: 'Guilty of this! Always worth checking WCAG contrast early.',
			likes: likeIds('noah', 'chloe'),
		},
		{
			post: 'zaraPost',
			user: 'ben',
			comment: 'Sending a couple of awesome indie tools your way!',
			likes: likeIds('zara'),
		},
		{
			post: 'lucasPost',
			user: 'isabella',
			comment: 'The color grading came out gorgeous.',
			likes: likeIds('lucas', 'hana'),
		},
		{
			post: 'rohanPost',
			user: 'omar',
			comment: '100%. Short-lived tokens plus 2FA should be default everywhere.',
			likes: likeIds('rohan', 'alex'),
		},
		{
			post: 'taraPost',
			user: 'alex',
			comment: 'Count me in for Saturday! Excited for the demos.',
			likes: likeIds('tara', 'priya'),
			replies: [makeReply('tara', 'alex', 'Awesome! See you there at 11.')],
		},
		{
			post: 'ninaPost',
			user: 'elena',
			comment: 'Halving latency with minimal accuracy drop is such a great trade-off.',
			likes: likeIds('nina'),
		},
	];

	for (const def of commentDefinitions) {
		await upsertComment({
			post: p[def.post],
			user: u[def.user],
			comment: def.comment,
			likes: def.likes,
			replies: def.replies,
		});
	}

	const counts = {
		users: await Users.countDocuments(),
		posts: await Posts.countDocuments(),
		comments: await Comments.countDocuments(),
		friendRequests: await FriendRequest.countDocuments(),
	};

	console.log('Seed completed successfully:', counts);
	console.log(`Test login: alex@strokes.dev / ${DEFAULT_PASSWORD}`);
}

seed()
	.catch((err) => {
		console.error('Seed failed:', err);
		process.exitCode = 1;
	})
	.finally(async () => {
		await mongoose.disconnect();
	});
