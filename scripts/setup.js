#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Yagya Bhagwan App...\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.error('❌ Node.js version 18 or higher is required');
  console.error(`Current version: ${nodeVersion}`);
  process.exit(1);
}

console.log(`✅ Node.js version: ${nodeVersion}`);

// Check if Expo CLI is installed
try {
  execSync('expo --version', { stdio: 'pipe' });
  console.log('✅ Expo CLI is installed');
} catch (error) {
  console.log('📦 Installing Expo CLI...');
  execSync('npm install -g @expo/cli', { stdio: 'inherit' });
  console.log('✅ Expo CLI installed');
}

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '..', '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file...');
  const envContent = `# API Configuration
EXPO_PUBLIC_API_URL=https://api.yagyabhagwan.com
EXPO_PUBLIC_API_VERSION=v1

# Payment Gateways
EXPO_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Google Services
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Video Streaming
EXPO_PUBLIC_WEBRTC_SERVER_URL=wss://webrtc.yagyabhagwan.com
EXPO_PUBLIC_STREAMING_SERVER_URL=https://stream.yagyabhagwan.com

# Development
EXPO_PUBLIC_DEBUG_MODE=true
EXPO_PUBLIC_LOG_LEVEL=debug
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created');
}

// Install dependencies
console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed');
} catch (error) {
  console.error('❌ Failed to install dependencies');
  console.error(error.message);
  process.exit(1);
}

// Prebuild for native platforms
console.log('🔨 Prebuilding for native platforms...');
try {
  execSync('npx expo prebuild --clean', { stdio: 'inherit' });
  console.log('✅ Prebuild completed');
} catch (error) {
  console.warn('⚠️  Prebuild failed, but this is normal for some configurations');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📱 Next steps:');
console.log('1. Update the .env file with your API keys');
console.log('2. Run "npm start" to start the development server');
console.log('3. Run "npm run android" or "npm run ios" to run on device/simulator');
console.log('\n🔗 Useful commands:');
console.log('- npm start: Start development server');
console.log('- npm run android: Run on Android');
console.log('- npm run ios: Run on iOS');
console.log('- npm run web: Run on web');
console.log('- npm run lint: Run linter');
console.log('- npx expo prebuild --clean: Clean and rebuild native code');
console.log('\n📚 Documentation: https://github.com/your-username/yagya-bhagwan#readme');
