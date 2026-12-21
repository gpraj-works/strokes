import mongoose from 'mongoose';
import { env } from './envConfig.js';

let cachedPromise = null;

const dbConnect = async () => {
	if (mongoose.connection.readyState === 1) {
		return mongoose.connection;
	}

	if (!env.conn) {
		throw new Error('MONGO_URI is not configured');
	}

	if (!cachedPromise) {
		cachedPromise = mongoose
			.connect(env.conn, {
				serverSelectionTimeoutMS: 5000,
			})
			.then((mongooseInstance) => {
				console.log('🔸 Database connected!');
				return mongooseInstance.connection;
			})
			.catch((error) => {
				cachedPromise = null;
				console.log('database connection failed : ' + error);
				throw error;
			});
	}

	return cachedPromise;
};

export default dbConnect;
