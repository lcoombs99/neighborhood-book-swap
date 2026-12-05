
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function bookDetailsPageLoader({ params }) {

  try {
    await auth.authStateReady();

    const loggedInUser = auth.currentUser;

    // Always fetch reviews - doesn't rely on logged in user
    const reviewsPromise = fetch(
      `${API_URL}/reviews/${params.bookId}.json`
    );

    // Only fetch the users profile if logged in not null
    const userPromise = loggedInUser
      ? loggedInUser.getIdToken().then((token) =>
        fetch(
          `${API_URL}/users/${loggedInUser.uid}.json?auth=${encodeURIComponent(token)}`
        )
      )
      : Promise.resolve(null);

    // Promise.all: request at same time and wait for both to complete
    const [userResponse, reviewsResponse] = await Promise.all([
      userPromise,
      reviewsPromise
    ]);

    if (!reviewsResponse.ok || (userResponse && !userResponse.ok)) {
      throw new Response('Unable to load book details data.', {
        status: 500
      });    }

    const userResponseData = userResponse ? await userResponse.json() : null;

    const reviewsResponseData = await reviewsResponse.json();

    const favoriteIds = Array.isArray(userResponseData?.favorites)
      ? userResponseData.favorites
      : Object.values(userResponseData?.favorites || {});

    // transform reviews response from db
    const reviews = Object.entries(reviewsResponseData || {}).map(
      ([userId, review]) => ({
        userId,
        ...review
      })
    );

    // return both
    return {
      favoriteIds,
      reviews
    };

  } catch (error) {
    console.error('Book details loader error:', error);

    throw new Response('Unable to load book details data.', {
      status: 500
    });
  }
}
