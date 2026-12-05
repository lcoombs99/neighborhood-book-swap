import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function requestedBookDetailsAction({ request, params }) {
  const formData = await request.formData();
  const intent = formData.get('intent');

  await auth.authStateReady();

  const user = auth.currentUser;

  if (!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

  // ---------------- ADD / UPDATE REVIEW -----------------
  if (intent === 'addReview') {
   
    const rating = Number(formData.get('rating'));
    const comment = formData.get('comment')?.trim() || '';

    // Validate the rating
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return { message: 'Please select a valid rating.' };
    }
 
    // Retrieve the user's profile for their display name
    const userResponse = await fetch(
      `${API_URL}/users/${user.uid}.json?auth=${encodeURIComponent(token)}`
    );

    if (!userResponse.ok) {
      return { message: 'Unable to retrieve your profile.' };
    }

    const profileData = await userResponse.json();

    if (!profileData) {
      return { message: 'User profile not found.' };
    }

    // Build the review object
    const reviewData = {
      userDisplayName: profileData.displayName,
      rating,
      comment,
      createdAt: Date.now()
    };

    // Save the review under the book ID and user ID
    const response = await fetch(
      `${API_URL}/reviews/${params.bookId}/${user.uid}.json?auth=${encodeURIComponent(token)}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(reviewData)
      }
    );

    if (!response.ok) {
      return { message: 'Unable to save your review. Please try again.' };
    }

    return {
      message: 'Your review was submitted successfully!'
    };
  }


  // ---------------- DELETE BOOK ---------------------------

  if (intent === 'delete') {
    try {
      const url = `${API_URL}/requests/${params.bookId}.json?auth=${encodeURIComponent(token)}`;

      const response = await fetch(url, {
        method: 'DELETE'
      });

      if (!response.ok) {
        return { message: 'Unable to delete this request. Please try again.' };
      }

      return redirect('/requested_books');

    } catch (error) {
      console.error('Delete request error:', error);
      return { message: 'Something went wrong while deleting this request.' };
    }
  }

  return { message: 'Invalid action.' };
}