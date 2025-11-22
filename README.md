# Habit Tracker

A beautiful and intuitive React Native mobile application for tracking your daily habits. Build consistency, track your progress, and visualize your journey with calendar views and detailed statistics.

## Features

- ✅ **Habit Management**: Create, edit, and delete habits with custom colors
- 📅 **Calendar View**: Visualize your habit completion history with monthly calendar grids
- 📊 **Statistics Dashboard**: Track your progress with:
  - Current streak
  - Longest streak
  - Completion rate
  - Total completions
- 💾 **Local Storage**: All data is stored locally on your device using AsyncStorage
- 🎨 **Modern UI**: Clean, intuitive interface with smooth navigation
- 📱 **Cross-Platform**: Works on both iOS and Android

## Screenshots

The app features three main screens:
- **Home Screen**: View and manage all your habits
- **Calendar Screen**: See your completion history in a calendar format
- **Stats Screen**: Analyze your progress with detailed statistics

## Tech Stack

- **React Native** 0.82.1
- **React Navigation** - Bottom tab navigation
- **AsyncStorage** - Local data persistence
- **React Native Calendars** - Calendar visualization
- **React Native Vector Icons** - Icon library
- **React Native Gesture Handler** - Touch interactions
- **React Native Reanimated** - Smooth animations

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 20
- **npm** or **yarn**
- **React Native development environment** set up:
  - For iOS: Xcode and CocoaPods
  - For Android: Android Studio and Android SDK
- **Metro bundler** (comes with React Native)

For detailed setup instructions, visit the [React Native Environment Setup Guide](https://reactnative.dev/docs/environment-setup).

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Habittracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies** (iOS only)
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

## Running the App

### Start Metro Bundler

In the project root directory, run:

```bash
npm start
# or
yarn start
```

### Run on Android

Open a new terminal and run:

```bash
npm run android
# or
yarn android
```

### Run on iOS

Open a new terminal and run:

```bash
npm run ios
# or
yarn ios
```

## Project Structure

```
Habittracker/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AddHabitModal.js
│   │   ├── CalendarView.js
│   │   ├── HabitCard.js
│   │   └── StatsCard.js
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.js
│   ├── screens/            # Main app screens
│   │   ├── HomeScreen.js
│   │   ├── CalendarScreen.js
│   │   └── StatsScreen.js
│   └── utils/              # Utility functions
│       ├── dateHelpers.js
│       └── storage.js
├── android/                # Android native code
├── ios/                    # iOS native code
├── App.js                  # Root component
└── package.json
```

## Usage

### Adding a Habit

1. Tap the **+** button on the Home screen
2. Enter a habit name
3. Choose a color for your habit
4. Tap "Add Habit"

### Tracking Habits

- **Mark as complete**: Tap the checkbox on a habit card
- **Unmark**: Tap the checkbox again to remove the completion
- **Delete habit**: Long press or use the delete button on a habit card

### Viewing Calendar

Navigate to the **Calendar** tab to see:
- Monthly view of all your habits
- Completion dots for each day you completed a habit
- Navigate between months using arrow buttons

### Viewing Statistics

Navigate to the **Stats** tab to see:
- Current streak (consecutive days)
- Longest streak achieved
- Overall completion rate percentage
- Total number of completions

## Development

### Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm test` - Run tests
- `npm run lint` - Run ESLint

### Code Style

The project uses:
- **ESLint** for code linting
- **Prettier** for code formatting

## Data Storage

All habit data is stored locally on your device using `@react-native-async-storage/async-storage`. Your data persists between app sessions and is never sent to external servers.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.

## Troubleshooting

### Common Issues

**Metro bundler won't start:**
- Clear Metro cache: `npm start -- --reset-cache`

**iOS build fails:**
- Make sure CocoaPods are installed: `bundle exec pod install` in the `ios` directory
- Clean build folder in Xcode: Product → Clean Build Folder

**Android build fails:**
- Clean gradle: `cd android && ./gradlew clean && cd ..`
- Make sure Android SDK and build tools are properly installed

For more troubleshooting help, visit the [React Native Troubleshooting Guide](https://reactnative.dev/docs/troubleshooting).

## Learn More

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation Documentation](https://reactnavigation.org/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)
