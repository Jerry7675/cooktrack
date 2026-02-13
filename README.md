# 🍳 CookTrack

A beautiful production-grade React Native app built with Expo for tracking daily cooking activity and managing earnings.

## ✨ Features

- **🔐 Time-Based Verification System**: TOTP-style rolling codes that refresh every 5 minutes for secure cook verification
- **📅 Custom Calendar**: Build-from-scratch calendar with beautiful animations
- **💰 Wallet & Earnings**: Track earnings per cook with secure cash-out functionality
- **📊 Rich Analytics**: Weekly, monthly, and all-time statistics with animated charts
- **🔥 Streak Tracking**: Stay motivated with current and best streak tracking
- **✨ Smooth Animations**: React Native Reanimated v3 for butter-smooth 60fps animations
- **💾 Persistent Storage**: MMKV for lightning-fast local data persistence
- **🎨 Beautiful UI**: Dark theme with glassmorphism effects and gradient accents

## 🛠️ Tech Stack

- **Framework**: Expo SDK 51+ with Expo Router v3
- **Language**: TypeScript (strict mode)
- **Navigation**: Expo Router (file-based routing)
- **Animations**: React Native Reanimated v3
- **State Management**: Zustand with MMKV persistence
- **Date Utilities**: date-fns
- **Icons**: Expo Vector Icons (Feather)
- **Fonts**: Google Fonts (Syne + DM Sans)
- **Gradients**: Expo Linear Gradient
- **Haptics**: Expo Haptics

## 📁 Project Structure

```
cooktrack/
├── app/                      # Expo Router pages
│   ├── (tabs)/              # Bottom tab screens
│   │   ├── _layout.tsx      # Custom tab bar
│   │   ├── index.tsx        # Home dashboard
│   │   ├── calendar.tsx     # Calendar view
│   │   ├── wallet.tsx       # Wallet & transactions
│   │   └── stats.tsx        # Analytics & charts
│   ├── modal/               # Modal screens
│   │   ├── verify-cook.tsx  # Code verification
│   │   └── cashout.tsx      # Cash out verification
│   └── _layout.tsx          # Root layout
├── components/              # Reusable components
│   ├── ui/                  # Base UI components
│   ├── calendar/            # Calendar components
│   └── ...
├── store/                   # Zustand stores
│   ├── useCookStore.ts      # Cook entries state
│   ├── useWalletStore.ts    # Wallet & transactions
│   └── useCodeStore.ts      # Verification codes
├── hooks/                   # Custom React hooks
├── utils/                   # Utility functions
└── types/                   # TypeScript types
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Navigate to the project directory**:

   ```bash
   cd cooktrack
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npx expo start
   ```

4. **Run on your device**:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## 🔑 Verification Code System

The app uses a time-based verification code system (similar to TOTP):

- Codes change every **5 minutes** automatically
- Codes are deterministic based on the current time window
- No backend required - fully offline capable
- The "code provider" sees the current code with a countdown timer
- The "cook" enters the code to verify their cooking session

### Configuration

Edit the shared secret in [`utils/constants.ts`](utils/constants.ts):

```typescript
export const SHARED_SECRET = "your-custom-secret-here";
export const CODE_WINDOW_MINUTES = 5; // Change refresh interval
export const RATE_PER_COOK = 95; // Earnings per cook
```

## 📖 How to Use

### For the Cook:

1. **Mark a Day as Cooked**:
   - Navigate to Calendar or tap "Mark Today as Cooked" on Home
   - Enter the 6-digit verification code
   - Earn R95 (or your configured rate) upon successful verification

2. **View Earnings**:
   - Check your balance in the Wallet tab
   - See all transactions and history

3. **Cash Out**:
   - Tap "Cash Out" in the Wallet tab
   - Enter verification code to confirm
   - Balance resets to R0

4. **Track Progress**:
   - Home: See current month earnings and streak
   - Calendar: Visual overview of cooked days
   - Stats: Detailed analytics and charts

### For the Code Provider:

The code provider can display the current verification code by:

- Building a simple admin view (not included in this version)
- Or checking the code programmatically using the `generateCurrentCode()` function

## 🎨 Customization

### Colors

Edit the color scheme in [`utils/constants.ts`](utils/constants.ts):

```typescript
export const COLORS = {
  background: "#0A0A0F",
  primary: "#FF6B35",
  secondary: "#FFD166",
  accent: "#06FFA5",
  // ... more colors
};
```

### Fonts

The app uses:

- **Syne** (Bold/Regular) for headings and numbers
- **DM Sans** (Regular/Bold) for body text

## 🏗️ Building for Production

### iOS

```bash
npx expo build:ios
```

### Android

```bash
npx expo build:android
```

## 📝 Key Files

- `app/_layout.tsx` - Root layout with font loading
- `app/(tabs)/_layout.tsx` - Custom animated tab bar
- `store/useCookStore.ts` - Cook entries management
- `store/useWalletStore.ts` - Wallet & earnings management
- `utils/codeGenerator.ts` - Verification code logic
- `utils/calculations.ts` - Streak & earnings calculations

## 🐛 Troubleshooting

### Fonts not loading

Clear cache and restart:

```bash
npx expo start -c
```

### Animations not working

Make sure Reanimated plugin is in `babel.config.js`:

```javascript
plugins: ["react-native-reanimated/plugin"];
```

### Storage not persisting

Check that MMKV is properly linked:

```bash
npm install react-native-mmkv
npx expo prebuild
```

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

Built with ❤️ using:

- Expo Team for the amazing framework
- Software Mansion for React Native Reanimated
- Zustand for simple state management
- date-fns for date utilities

---

**Happy Cooking! 🍳**
