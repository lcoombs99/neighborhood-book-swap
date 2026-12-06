import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
    apiKey: "AIzaSyA79-76BEU9hIMzNr6ODx3vPRMhI4BOAnY",
    authDomain: "neighborhood-book-swap.firebaseapp.com",
    databaseURL: "https://neighborhood-book-swap-default-rtdb.firebaseio.com",
    projectId: "neighborhood-book-swap",
    storageBucket: "neighborhood-book-swap.firebasestorage.app",
    messagingSenderId: "607381121222",
    appId: "1:607381121222:web:466868e8f653322e838fc7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);