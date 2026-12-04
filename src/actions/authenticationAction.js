import { redirect } from "react-router-dom";
import { API_URL } from "../utils/constants.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export async function authenticationAction({ request}) {
    const formData = await request.formData();
    
    const email = formData.get('email')?.trim();
    const password = formData.get('password');

    const url = new URL(request.url);
    const isSignup = url.searchParams.get('mode') === 'signup';

    if (!email || !password) {
        return {
            message: 'Please enter your email and password.'
        };
    }

    try {
        let userCredential;

        if (isSignup) {
            userCredential = await createUserWithEmailAndPassword(auth, email, password);

        } else {
            userCredential = await signInWithEmailAndPassword(auth, email, password);
        }
        const user = userCredential.user;
        const token = await user.getIdToken();

        const profileUrl = `${API_URL}/users/${user.uid}.json?auth=${encodeURIComponent(token)}`;
        const profileResponse = await fetch(profileUrl);

        if (!profileResponse.ok) {
            throw new Error('Unable to retrieve user profile.');
        }

        const existingProfile = await profileResponse.json();

        if (!existingProfile) {
            const displayName = email.split('@')[0];

        const createProfileResponse = await fetch(profileUrl, {
            method: 'PUT',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            email: user.email,
            displayName,
            favorites: []
            })
        });

        if (!createProfileResponse.ok) {
            throw new Error('Unable to create user profile.');
        }
        }

        return redirect('/profile');

    } catch (error) {
        console.error('Authenticatioin error:', error.code, error.message);

        if (error.code === 'auth/email-already-in-use') {
            return {message: 'An account already exists with this email.'}
        }

        if (error.code === 'auth/invalid-email') {
            return { message: 'Please enter a valid email address.'};
        }

        if (
            error.code === 'auth/invalid-credential' ||
            error.code === 'auth/user-not-found' ||
            error.code === 'auth/wrong-password'
        ) {
            return {message: 'Incorrect email or password.'}
        }

        if (error.code === 'auth/weak-password') {
            return {message: 'please choose a stronger password.'};
        }

        return {
            message: 'Unable to authenticate. Please try again.'
        };
    }
    
}
