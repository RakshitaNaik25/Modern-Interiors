
require('dotenv').config({ path: '.env.local' });
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function testConfig() {
  console.log('Testing Cloudinary config...');
  console.log('Cloud Name:', process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
  console.log('API Key:', process.env.CLOUDINARY_API_KEY);
  
  try {
    const result = await cloudinary.api.ping();
    console.log('Ping result:', result);
    console.log('✅ Cloudinary connection successful!');
  } catch (error) {
    console.error('❌ Cloudinary connection failed:', error.message);
  }
}

testConfig();
