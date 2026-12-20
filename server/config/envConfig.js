import dotenv from 'dotenv';
dotenv.config();

const envConfig = {
	conn: process.env.MONGO_URI,
	code: process.env.SECRET,
	port: 3002,
	// appUrl: 'http://localhost:3002/api/v1',
	appUrl: 'https://strokeserver.vercel.app/api/v1',
	mail: {
		host: process.env.MAIL_HOST,
		port: 465,
		secure: true, // true for port 465 (SSL), false for port 587 (TLS)
		auth: {
			user: process.env.MAIL_USERNAME,
			pass: process.env.MAIL_PASSWORD,
		},
	},
};

export const env = envConfig;
