import { API_URL } from '../utils/constants.js';
import { redirect } from 'react-router-dom';
import { auth } from '../firebase.js';

export async function userProfileLoader() {
  await auth.authStateReady();
  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

  const response = await fetch(
    `${API_URL}/users/${user.uid}.json?auth=${encodeURIComponent(token)}`
  );

  if (response.status === 401) {
    throw new Response(
      JSON.stringify({
        title: 'Unauthorized',
        message: 'Something went wrong while retrieving this user.'
      }),
      { status: 500 }
    );
  }
  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        title: 'Load Error',
        message: 'Something went wrong while retrieving this user.'
      }),
      { status: 500 }
    );
  }

  const data = await response.json();

  if (!data) {
    throw new Response(
      JSON.stringify({
        title: 'User not found',
        message: 'This user may not exist.'
      }),
      { status: 404 }
    );
  }

  return {
    ...data,
    uid: user.uid
  };
}