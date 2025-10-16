# 🕉️ Yagya Bhagwan - Live Yagna Ceremonies App

A modern, beautiful React Native app for live streaming sacred Yagna ceremonies with comprehensive features for spiritual community engagement.

## ✨ Features

### 🎥 Live Video Streaming
- **High-quality live streaming** with WebRTC support
- **Multiple quality options** (Auto, 1080p, 720p, 480p)
- **Fullscreen support** with landscape orientation
- **Real-time viewer count** and live indicators
- **Buffering indicators** and smooth playback

### 🏛️ Sacred Ceremonies
- **Live Yagna ceremonies** from sacred locations
- **Multiple ceremony types**: Havan, Puja, Aarti, Kirtan
- **Detailed ceremony information** with priest details
- **Ceremony scheduling** and calendar integration
- **Ceremony history** and recordings

### 💰 Donation System
- **Secure payment integration** with multiple gateways
- **Multiple payment methods**: UPI, Cards, Net Banking, Wallets
- **Custom donation amounts** with popular options
- **Donor information management**
- **Real-time donation processing**

### 📱 Modern UI/UX
- **Beautiful Material Design 3** with custom theming
- **Smooth animations** and transitions
- **Responsive design** for all screen sizes
- **Dark/Light theme support**
- **Intuitive navigation** with drawer and tab navigation

### 🌐 Multi-language Support
- **English and Hindi** (Devanagari) support
- **Sacred Sanskrit terms** with proper fonts
- **Cultural sensitivity** in design and content

## 🚀 Technology Stack

### Core Framework
- **Expo SDK 52** - Latest stable version
- **React Native 0.76.3** - Latest version
- **React 18.3.1** - Modern React with hooks
- **TypeScript** - Type safety and better development experience

### Navigation & UI
- **Expo Router** - File-based routing
- **React Navigation** - Navigation library
- **React Native Paper** - Material Design components
- **React Native Reanimated** - Smooth animations
- **React Native Gesture Handler** - Touch interactions

### Video & Media
- **Expo AV** - Video playback and recording
- **React Native Video** - Advanced video features
- **React Native WebRTC** - Real-time communication
- **Expo Camera** - Camera integration

### Payment & Services
- **Razorpay** - Payment gateway integration
- **React Native Keychain** - Secure storage
- **React Native Biometrics** - Biometric authentication
- **React Native Permissions** - Permission management

### Performance & Optimization
- **React Native SVG** - Vector graphics
- **React Native Animatable** - Additional animations
- **React Native Skeleton** - Loading states
- **React Native Super Grid** - Optimized lists
- **React Native Modal** - Modal presentations

## 📦 Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo CLI** (`npm install -g @expo/cli`)
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/yagya-bhagwan.git
cd yagya-bhagwan
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure Environment
Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_API_URL=https://api.yagyabhagwan.com
EXPO_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### 4. Start Development Server
```bash
npm start
# or
yarn start
```

### 5. Run on Device/Simulator
```bash
# Android
npm run android
# or
yarn android

# iOS
npm run ios
# or
yarn ios

# Web
npm run web
# or
yarn web
```

## 🏗️ Project Structure

```
yagya-bhagwan/
├── app/                          # App screens (Expo Router)
│   ├── (drawer)/                 # Drawer navigation screens
│   │   ├── index.tsx             # Live Yagna screen
│   │   ├── about-yagna.tsx      # About Yagna information
│   │   └── specific-yagna.tsx    # Yagna scheduling
│   ├── _layout.tsx               # Root layout
│   └── modal.tsx                 # Modal screens
├── components/                   # Reusable components
│   ├── DonationModal.tsx         # Donation system
│   ├── LiveVideoPlayer.tsx      # Video player
│   └── ui/                      # UI components
├── constants/                    # App constants
│   └── theme.ts                  # Theme configuration
├── hooks/                        # Custom React hooks
├── assets/                       # Static assets
│   ├── images/                  # Images and icons
│   └── sounds/                   # Audio files
├── android/                      # Android-specific code
├── ios/                          # iOS-specific code
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🎨 Design System

### Color Palette
- **Primary**: `#FF6B35` (Saffron Orange)
- **Secondary**: `#8B4513` (Saddle Brown)
- **Tertiary**: `#DAA520` (Goldenrod)
- **Surface**: `#FFFFFF` (White)
- **Background**: `#FAFAFA` (Light Gray)

### Typography
- **Primary Font**: Mukta (Google Fonts)
- **Devanagari Font**: Noto Sans Devanagari
- **Font Weights**: 400 (Regular), 600 (SemiBold), 700 (Bold)

### Components
- **Material Design 3** components
- **Custom animations** with Reanimated
- **Responsive design** for all devices
- **Accessibility** support

## 🔧 Configuration

### Expo Configuration (`app.json`)
```json
{
  "expo": {
    "name": "Yagya Bhagwan",
    "slug": "yagya-bhagwan",
    "version": "1.0.0",
    "orientation": "portrait",
    "newArchEnabled": false,
    "plugins": [
      "expo-router",
      "expo-av",
      "expo-camera",
      "expo-notifications"
    ]
  }
}
```

### Android Permissions
```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.WAKE_LOCK" />
<uses-permission android:name="android.permission.VIBRATE" />
```

## 🚀 Deployment

### Development Build
```bash
expo build:android
expo build:ios
```

### Production Build
```bash
eas build --platform android
eas build --platform ios
```

### App Store Deployment
```bash
eas submit --platform android
eas submit --platform ios
```

## 📱 Features Implementation

### Live Streaming
- **WebRTC integration** for real-time streaming
- **Multiple quality options** for different network conditions
- **Fullscreen support** with orientation locking
- **Live indicators** and viewer count
- **Chat integration** (future feature)

### Donation System
- **Multiple payment gateways** (Razorpay, Stripe)
- **Secure payment processing** with encryption
- **Donation tracking** and receipts
- **Tax-deductible receipts** (future feature)

### User Experience
- **Offline support** with caching
- **Push notifications** for ceremony reminders
- **Biometric authentication** for security
- **Multi-language support** (English/Hindi)

## 🔒 Security Features

- **Secure payment processing** with PCI compliance
- **Biometric authentication** for sensitive operations
- **Encrypted data storage** with React Native Keychain
- **Secure API communication** with HTTPS
- **Permission management** for camera and microphone

## 📊 Performance Optimization

- **Lazy loading** for better performance
- **Image optimization** with Expo Image
- **Memory management** for video streaming
- **Background processing** for notifications
- **Caching strategies** for offline support

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run e2e
```

### Performance Testing
```bash
npm run perf
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Sacred traditions** and spiritual communities
- **Open source contributors** and libraries
- **Material Design** team for design system
- **Expo team** for the amazing development platform

## 📞 Support

For support, email support@yagyabhagwan.com or join our community at [Discord](https://discord.gg/yagyabhagwan).

## 🔮 Future Roadmap

- [ ] **AI-powered recommendations** for ceremonies
- [ ] **Virtual reality** support for immersive experience
- [ ] **Community features** with user profiles
- [ ] **Ceremony booking** and ticketing system
- [ ] **Multi-language support** for more languages
- [ ] **Offline mode** with downloaded content
- [ ] **Social sharing** and community building
- [ ] **Analytics dashboard** for ceremony insights

---

**Made with ❤️ for the spiritual community**

*"सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः"*  
*"May all beings be happy and free from illness"*