import './polyfills/slowbuffer.cjs';
import bodyParser from 'body-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import dbConnect from './config/dbConfig.js';
import { env } from './config/envConfig.js';
import { errorMiddleware } from './middlewares/index.js';
import router from './routes/index.js';

const app = express();
const port = env.port || 3002;
const __dirname = path.resolve(path.dirname(''));

app.use(express.static(path.join(__dirname, 'views')));
app.use(helmet());
const allowedOrigins = [
	'https://stroke.vercel.app',
	'http://localhost:5173',
	'http://127.0.0.1:5173',
];
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(morgan('dev'));
app.use('/api/v1', async (req, res, next) => {
	try {
		await dbConnect();
		next();
	} catch (error) {
		return res.status(503).json({
			status: 'FAILED',
			message: 'Database connection failed',
		});
	}
});
app.use('/api/v1', router);

app.use('/', (req, res) => res.json({ message: 'Welcome to strokes' }));

app.use(errorMiddleware);

if (!process.env.VERCEL) {
	await dbConnect().catch(() => {});
	app.listen(port, () => console.log(`🔸 Server running on ${port}`));
}

export default app;
