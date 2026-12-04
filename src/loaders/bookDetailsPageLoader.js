import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function bookDetailsPageLoader({ params }) {
  // Promise.all: request at same time and wait for both to complete
  await auth.authStateReady();
  const loggedInUser = auth.currentUser;
  const token = await loggedInUser.getIdToken();

  const [userResponse, reviewsResponse] = await Promise.all([
    fetch(`${API_URL}/users/${loggedInUser.uid}.json?auth=${encodeURIComponent(token)}`),
    fetch(`${API_URL}/reviews/${params.bookId}.json`)
  ]);

  if (!userResponse.ok || !reviewsResponse.ok) {
    throw new Response('Unable to load book details data.', {
      status: 500
    });
  }

  const userResponseData = await userResponse.json();
  const reviewsResponseData = await reviewsResponse.json();

  if (!userResponseData) {
    throw new Response('User not found.', { status: 404 });
  }

  const favoriteIds = Array.isArray(userResponseData.favorites)
    ? userResponseData.favorites
    : Object.values(userResponseData.favorites || {});

  const reviews = Object.entries(reviewsResponseData || {}).map(
    ([userId, review]) => ({
      userId,
      ...review
    })
  );

  return {
    favoriteIds,
    reviews
  };
}
