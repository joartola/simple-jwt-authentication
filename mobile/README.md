# React Native Mobile App - JWT Authentication

## 📱 Getting Started

### Prerequisites
- Node.js installed
- Expo CLI (will be installed with dependencies)
- Expo Go app on your phone (iOS/Android) OR
- iOS Simulator (Mac only) OR
- Android Emulator

### Installation

1. **Install all dependencies** (from root directory):
```bash
cd /Users/joartola/Code/JWT-Token-Example
npm install
```

2. **Start the API server** (required):
```bash
npm run dev:api
```

3. **Start the mobile app** (in a new terminal):
```bash
npm run dev:mobile
```

### Running the App

After running `npm run dev:mobile`, you'll see a QR code. You have three options:

#### Option 1: Physical Device (Recommended for students)
1. Install **Expo Go** app from App Store (iOS) or Play Store (Android)
2. Scan the QR code with your camera (iOS) or Expo Go app (Android)
3. **Important**: Update the API URL in `mobile/src/services/api.js`:
   ```javascript
   // Find your computer's IP address:
   // Mac: ipconfig getifaddr en0
   // Windows: ipconfig
   const API_URL = 'http://YOUR_IP_ADDRESS:5001/api';
   ```

#### Option 2: iOS Simulator (Mac only)
```bash
npm run ios --workspace=mobile
```

#### Option 3: Android Emulator
```bash
npm run android --workspace=mobile
```

## 🎯 Features

### Authentication Screens
- **Login**: Email and password authentication
- **Register**: Create new account with username, email, password
- **Auto-login**: Remembers user session using AsyncStorage

### Dashboard
- Display user information (ID, username, email)
- Fetch and display protected data from API
- Show JWT token for educational purposes
- Pull-to-refresh functionality
- Logout functionality

## 📂 Project Structure

```
mobile/
├── App.js                      # Main app component
├── app.json                    # Expo configuration
├── babel.config.js             # Babel configuration
├── package.json                # Dependencies
└── src/
    ├── screens/
    │   ├── AuthScreen.js       # Login/Register screen
    │   └── DashboardScreen.js  # Protected dashboard
    └── services/
        └── api.js              # API calls to Express backend
```

## 🔐 How It Works

### 1. **Authentication Flow**
```
User enters credentials → API validates → Returns JWT token
→ Token saved in AsyncStorage → User authenticated
```

### 2. **Protected Routes**
```
User makes request → Token retrieved from AsyncStorage
→ Token sent in Authorization header → API verifies
→ Data returned or 401 error
```

### 3. **Token Storage**
- Uses `@react-native-async-storage/async-storage`
- Persists between app launches
- Similar to localStorage in web apps

## 🎓 Key Concepts for Students

### React Native vs React Web

| Concept | Web (React) | Mobile (React Native) |
|---------|-------------|----------------------|
| **Storage** | localStorage | AsyncStorage |
| **Styling** | CSS files | StyleSheet object |
| **Elements** | `<div>`, `<span>` | `<View>`, `<Text>` |
| **Input** | `<input>` | `<TextInput>` |
| **Button** | `<button>` | `<TouchableOpacity>` |
| **Scroll** | CSS overflow | `<ScrollView>` |

### Important React Native Components

```javascript
// View - Like <div>
<View style={styles.container}>

// Text - All text must be in <Text>
<Text style={styles.title}>Hello</Text>

// TextInput - Form inputs
<TextInput
  value={email}
  onChangeText={setEmail}
  secureTextEntry  // For passwords
/>

// TouchableOpacity - Buttons with press effect
<TouchableOpacity onPress={handleLogin}>
  <Text>Login</Text>
</TouchableOpacity>

// ScrollView - Scrollable content
<ScrollView>
  {/* Content */}
</ScrollView>
```

### AsyncStorage (Mobile Storage)

```javascript
// Save data
await AsyncStorage.setItem('token', token);

// Retrieve data
const token = await AsyncStorage.getItem('token');

// Remove data
await AsyncStorage.removeItem('token');

// All operations are async!
```

## 🛠️ Configuration

### API Connection

Edit `mobile/src/services/api.js`:

```javascript
// For iOS Simulator / Android Emulator on same machine:
const API_URL = 'http://localhost:5001/api';

// For physical device (same WiFi network):
const API_URL = 'http://192.168.1.XXX:5001/api';

// Or use ngrok for tunneling (works anywhere):
// 1. Install: npm install -g ngrok
// 2. Run: ngrok http 5001
// 3. Copy the HTTPS URL: https://xxxx-xx-xx-xx-xx.ngrok-free.app
const API_URL = 'https://your-ngrok-url.ngrok-free.app/api';
```

### Find Your IP Address

**Mac/Linux:**
```bash
ipconfig getifaddr en0
```

**Windows:**
```bash
ipconfig
# Look for "IPv4 Address"
```

### Using ngrok (Alternative Method)

If you can't connect using your IP address or want to test from different networks:

1. **Install ngrok:**
```bash
npm install -g ngrok
```

2. **Start ngrok tunnel:**
```bash
ngrok http 5001
```

3. **Copy the HTTPS URL** from the terminal output:
```
Forwarding  https://abcd-12-34-56-78.ngrok-free.app -> http://localhost:5001
```

4. **Update API_URL** in `mobile/src/services/api.js`:
```javascript
const API_URL = 'https://abcd-12-34-56-78.ngrok-free.app/api';
```

**Benefits of ngrok:**
- Works from any network (no need for same WiFi)
- HTTPS support (more secure)
- Great for testing and demos
- Can share with others

## 🐛 Common Issues

### "Network request failed"
- Make sure API server is running
- Check API_URL is correct
- Ensure device and computer are on same WiFi network
- Try using your computer's IP address instead of localhost

### "Unable to resolve module"
- Run: `cd mobile && npm install`
- Clear cache: `npx expo start -c`

### App won't connect to API
- On physical device, `localhost` won't work
- Use your computer's IP address
- Make sure firewall allows connections on port 5001

## 📱 Testing the App

1. **Start fresh**:
   - Clear app data in Expo Go
   - Restart both API and mobile app

2. **Register a new account**:
   - Use unique email
   - Password minimum 6 characters

3. **Test features**:
   - Login/Logout
   - View user info
   - See protected data
   - Pull to refresh
   - View JWT token

4. **Test token expiration**:
   - Change `JWT_EXPIRES_IN` to `30s` in `api/.env`
   - Wait 30 seconds
   - Try to refresh → should logout automatically

## 🎨 Customization Ideas for Students

1. **Add a profile picture** using Expo ImagePicker
2. **Add password reset** functionality
3. **Implement biometric auth** (Touch ID / Face ID)
4. **Add dark mode** toggle
5. **Create more protected screens** (profile, settings)
6. **Add loading animations** with Lottie
7. **Implement push notifications**

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Expo Docs](https://docs.expo.dev/)
- [AsyncStorage Guide](https://react-native-async-storage.github.io/async-storage/)
- [React Navigation](https://reactnavigation.org/) (for multiple screens)

## 🔒 Security Notes

- Never commit API keys or secrets
- Use HTTPS in production
- Implement refresh tokens for production apps
- Consider using secure storage libraries for sensitive data
- Validate all user input on both client and server

## 📝 Assignment Ideas

1. **Basic**: Get the app running and create an account
2. **Intermediate**: Add a "Remember me" checkbox
3. **Advanced**: Implement automatic token refresh
4. **Challenge**: Add offline support with local database
