// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import RootNavigation from './src/navigation';

// export default function App() {
//   return (
//     <NavigationContainer>
//       <RootNavigation />
//     </NavigationContainer>
//   );
// }

// App.js - Habit Tracker Root File
import React from 'react';
import {StatusBar} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import 'react-native-gesture-handler';

const App = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <AppNavigator />
    </>
  );
};

export default App;
