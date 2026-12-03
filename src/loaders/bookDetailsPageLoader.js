import { API_URL, REMOVE_THIS_USER } from '../utils/constants.js';

export async function bookDetailsPageLoader({ params }) {
  // Promise.all: request at same time and wait for both to complete
  const [userResponse, reviewsResponse] = await Promise.all([
    fetch(`${API_URL}/users/${REMOVE_THIS_USER}.json`),
    fetch(`${API_URL}/reviews/${params.bookId}.json`)
  ]);

  if (!userResponse.ok || !reviewsResponse.ok) {
    throw new Response('Unable to load book details data.', {
      status: 500
    });
  }

  const user = await userResponse.json();
  const reviewsData = await reviewsResponse.json();

  if (!user) {
    throw new Response('User not found.', { status: 404 });
  }

  const favoriteIds = Array.isArray(user.favorites)
    ? user.favorites
    : Object.values(user.favorites || {});

  const reviews = Object.entries(reviewsData || {}).map(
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
