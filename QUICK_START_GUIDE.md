# 🚀 Quick Start Guide - Yagya Bhagwan App

## Option 1: Use Expo Go (RECOMMENDED - No Build Required!)

### Setup (5 minutes)

1. **Enable PowerShell Scripts** (one-time):
   ```powershell
   # Open PowerShell as Administrator and run:
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

2. **Install Dependencies**:
   ```bash
   cd D:\yagya-bhagwan
   npm install --legacy-peer-deps
   ```

3. **Install Expo Go on Your Phone**:
   - **Android**: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - **iOS**: [App Store](https://apps.apple.com/app/expo-go/id982107779)

### Run the App

1. **Start Development Server**:
   ```bash
   npx expo start
   ```

2. **On Your Phone**:
   - Open **Expo Go** app
   - Tap **Scan QR Code**
   - Scan the QR code from your terminal
   - **Done!** App runs instantly! 🎉

### Development Features

**Hot Reload**:
- Save any file → App updates automatically
- No rebuild needed!

**Debug Menu**:
- Shake your phone → Opens developer menu
- Or press `m` in terminal

**Reload App**:
- Press `r` in terminal to reload

**View Logs**:
- All logs appear in terminal
- Errors show on phone screen

---

## Option 2: Use Web Browser (Instant Preview!)

**Fastest way to see your app:**

```bash
npx expo start --web
```

Opens in browser at `http://localhost:8081` - No phone needed!

---

## Option 3: Android Emulator (If you have Android Studio)

1. **Open Android Studio** → **Virtual Device Manager**
2. **Start an emulator**
3. **Run**:
   ```bash
   npx expo start
   ```
4. **Press `a`** in terminal → App opens in emulator

---

## Common Commands

| Command | Description |
|---------|-------------|
| `npx expo start` | Start development server |
| `npx expo start --web` | Start in web browser |
| `npx expo start --tunnel` | Use tunnel (works across networks) |
| `npx expo start --clear` | Clear cache and start |
| `npx expo doctor` | Check for issues |

---

## Troubleshooting

### "Cannot find module" errors
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### PowerShell execution policy error
**Use Command Prompt (CMD)** instead:
- Press `Win + R`
- Type `cmd` → Enter
- Navigate: `cd D:\yagya-bhagwan`
- Run: `npx expo start`

### Connection issues with phone
```bash
# Use tunnel mode (works across any network)
npx expo start --tunnel
```

### App won't reload
```bash
# Clear cache and restart
npx expo start --clear
```

---

## 🎯 Recommended Workflow

1. **Development**: Use **Expo Go** on your phone
2. **Quick Testing**: Use **Web browser**
3. **Final Testing**: Build native APK (later, when ready)

---

## 📱 App Features Ready to Test

✅ **Live Yagna Streaming** - Watch live ceremonies  
✅ **Beautiful UI** - Material Design 3 with animations  
✅ **Drawer Navigation** - Easy navigation between sections  
✅ **About Yagna** - Detailed information about ceremonies  
✅ **Event Calendar** - Schedule and register for events  
✅ **Donation System** - Support sacred ceremonies  
✅ **Dark/Light Theme** - Automatic theme switching  
✅ **Hindi/English** - Bilingual support  

---

## 🎨 Testing Tips

1. **Try Dark Mode**: Enable dark mode on your phone to see theme
2. **Test Navigation**: Open drawer (swipe from left or tap menu)
3. **Watch Videos**: Tap any live ceremony card to watch
4. **Full Screen**: Tap fullscreen button in video player
5. **Change Quality**: Tap quality button for video options

---

**Need Help?** The app is fully functional in Expo Go - no Android Studio needed!

**Happy Coding!** 🕉️
