import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function bookDetailsAction({ request, params }) {
  const formData = await request.formData(); // gets hidden 'intent' field
  const intent = formData.get('intent'); // Identify form using 'intent' to determine correct operation

  await auth.authStateReady();

  const loggedInUser = auth.currentUser

  if (!loggedInUser) {
    return redirect('/authentication?mode=login');
  }

  const token = await loggedInUser.getIdToken();

  const url = `${API_URL}/books/${params.bookId}.json?auth=${encodeURIComponent(token)}`;

  // ----------------  BORROW BOOK --------------------

  if (intent === 'borrow') {
    // Retrieve the latest book data make sure no conflict/stale data
    const bookResponse = await fetch(url);

    if (!bookResponse.ok) {
      return { message: 'Unable to retrieve book information.' };
    }

    const book = await bookResponse.json();

    if (!book) {
      return { message: 'This book no longer exists.' };
    }

    if (book.status !== 'Available') {
      return { message: 'Sorry, this book is no longer available.' };
    }

    // Update only borrowing information on the book
    const borrowingData = {
      status: 'Borrowed',
      currentBorrowerId: loggedInUser.uid,
      borrowedAt: Date.now()
    };

    const response = await fetch(
      url,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(borrowingData)
      }
    );

    if (!response.ok) {
      return { message: 'Unable to borrow this book. Please try again.' };
    }

    return { message: 'Book successfully borrowed!' };
  }

  // ------------- RETURN BOOK---------------

  if (intent === 'return') {

    // Retrieve the latest book data
    const bookResponse = await fetch(url);

    if (!bookResponse.ok) {
      return { message: 'Unable to retrieve book information.' };
    }

    const book = await bookResponse.json();

    if (!book) {
      return { message: 'This book no longer exists.' };
    }

    // Verify that this user borrowed the book
    if (
      book.status !== 'Borrowed' ||
      book.currentBorrowerId !== loggedInUser.uid
    ) {
      return { message: 'You cannot return this book.' };
    }

    const returnData = {
      status: 'Available',
      currentBorrowerId: null,
      borrowedAt: null
    };

    const response = await fetch(
      url,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(returnData)
      }
    );

    if (!response.ok) {
      return { message: 'Unable to return this book. Please try again.' };
    }

    return { message: 'Book successfully returned!' };
  }


  // ---------------- ADD/REMOVE FAVORITES -----------------

  if (intent === 'addFavorite' || intent === 'removeFavorite') {
    
  const userUrl = `${API_URL}/users/${loggedInUser.uid}.json?auth=${encodeURIComponent(token)}`
  const userResponse = await fetch(userUrl);

    if (!userResponse.ok) {
      return { message: 'Unable to retrieve your profile.' };
    }

    const userResponseData = await userResponse.json();

    if (!userResponseData) {
      return { message: 'User profile not found.' };
    }
    const favorites = Array.isArray(userResponseData.favorites)
      ? userResponseData.favorites
      : Object.values(userResponseData.favorites || {});

    let updatedFavorites;

    if (intent === 'addFavorite') {
      if (favorites.includes(params.bookId)) {
        return { message: 'This book is already in your favorites.' };
      }

      updatedFavorites = [...favorites, params.bookId];
    } else {
      updatedFavorites = favorites.filter(
        (id) => id !== params.bookId
      );
    }

    const response = await fetch(userUrl,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        favorites: updatedFavorites
      })
    });


    if (response.status === 401) {
      return { message: 'Unauthorized.' };
    }

    if (!response.ok) {
      return { message: 'Unable to update your favorites.' };
    }

    return {
      message: intent === 'addFavorite'
        ? 'Book added to favorites!'
        : 'Book removed from favorites!'
    };
  }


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
      `${API_URL}/users/${loggedInUser.uid}.json?auth=${encodeURIComponent(token)}`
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
      `${API_URL}/reviews/${params.bookId}/${loggedInUser.uid}.json?auth=${encodeURIComponent(token)}`,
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
    const response = await fetch(url, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Response('Unable to delete book.', {
        status: response.status
      });
    }

    return redirect('/browse_books');
  }

  return {message: 'Invalid book action.'};
  
}