import axios from 'axios';

const CLOUD = import.meta.env.VITE_REACT_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'strokes';
const BASE_URL = `https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`;

const fileUpload = async (uploadFile) => {
	if (!CLOUD) {
		throw new Error('Image upload is not configured (missing cloud name)');
	}

	const formData = new FormData();
	formData.append('file', uploadFile);
	formData.append('upload_preset', UPLOAD_PRESET);

	try {
		const response = await axios.post(BASE_URL, formData);
		if (!response?.data?.secure_url) {
			throw new Error('Image upload failed');
		}
		return response.data.secure_url;
	} catch (error) {
		const message =
			error?.response?.data?.error?.message ||
			error?.message ||
			'Image upload failed';
		console.log('Image upload error:', message);
		throw new Error(message);
	}
};

export default fileUpload;
