import React from 'react';
import AppNavigation from './src/navigation';
import { auth } from './src/services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export default function App() {
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log('User is signed in');
      } else {
        console.log('User is signed out');
      }
    });
    return unsubscribe;
  }, []);

  return <AppNavigation />;
}