
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function requestDetailsPageLoader({ params }) {

  try {
    await auth.authStateReady();

    const loggedInUser = auth.currentUser;

    // Always fetch reviews - doesn't rely on logged in user
    const reviewsPromise = fetch(
      `${API_URL}/reviews/${params.bookId}.json`
    );

    // Promise.all: request at same time and wait for both to complete
    const [ reviewsResponse] = await Promise.all([
      reviewsPromise
    ]);

    if (!reviewsResponse.ok ) {
      throw new Response('Unable to load book details data.', {
        status: 500
      });    }

    

    const reviewsResponseData = await reviewsResponse.json();

    // transform reviews response from db
    const reviews =reviewsResponseData? Object.entries(reviewsResponseData || {}).map(
      ([userId, review]) => ({
        userId,
        ...review
      })
    ): [];

    // return both
    return {reviews};


  } catch (error) {
    console.error('Book details loader error:', error);

    throw new Response('Unable to load book details data.', {
      status: 500
    });
  }
}
