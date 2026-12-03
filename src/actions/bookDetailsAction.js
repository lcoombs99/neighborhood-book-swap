import { redirect } from 'react-router-dom';
import { API_URL, REMOVE_THIS_USER } from '../utils/constants.js';

// TODO: Replace with actual Authentication Token
const token = 'token';

export async function bookDetailsAction({ request, params }) {
  const formData = await request.formData(); // gets hidden 'intent' field
  const intent = formData.get('intent'); // Identify form using 'intent' to determine correct operation

  // ----------------  BORROW BOOK --------------------

  if (intent === 'borrow') {
    // Retrieve the latest book data make sure no conflict/stale data
    const bookResponse = await fetch(
      `${API_URL}/books/${params.bookId}.json`
    );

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
      currentBorrowerId: REMOVE_THIS_USER,
      borrowedAt: Date.now()
    };

    const response = await fetch(
      `${API_URL}/books/${params.bookId}.json`,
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
    const userId = REMOVE_THIS_USER;

    // Retrieve the latest book data
    const bookResponse = await fetch(
      `${API_URL}/books/${params.bookId}.json`
    );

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
      book.currentBorrowerId !== userId
    ) {
      return { message: 'You cannot return this book.' };
    }

    const returnData = {
      status: 'Available',
      currentBorrowerId: null,
      borrowedAt: null
    };

    const response = await fetch(
      `${API_URL}/books/${params.bookId}.json`,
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
    const userResponse = await fetch(
      `${API_URL}/users/${REMOVE_THIS_USER}.json`
    );

    if (!userResponse.ok) {
      return { message: 'Unable to retrieve your profile.' };
    }

    const user = await userResponse.json();

    if (!user) {
      return { message: 'User profile not found.' };
    }

    const favorites = Array.isArray(user.favorites)
      ? user.favorites
      : Object.values(user.favorites || {});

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

    const response = await fetch(
      `${API_URL}/users/${REMOVE_THIS_USER}.json`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          favorites: updatedFavorites
        })
      }
    );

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
    const userId = REMOVE_THIS_USER;

    const rating = Number(formData.get('rating'));
    const comment = formData.get('comment')?.trim() || '';

    // Validate the rating
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return { message: 'Please select a valid rating.' };
    }

    // Retrieve the user's profile for their display name
    const userResponse = await fetch(
      `${API_URL}/users/${userId}.json`
    );

    if (!userResponse.ok) {
      return { message: 'Unable to retrieve your profile.' };
    }

    const user = await userResponse.json();

    if (!user) {
      return { message: 'User profile not found.' };
    }

    // Build the review object
    const reviewData = {
      userDisplayName: user.displayName,
      rating,
      comment,
      createdAt: Date.now()
    };

    // Save the review under the book ID and user ID
    const response = await fetch(
      `${API_URL}/reviews/${params.bookId}/${userId}.json`,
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
    const url = token
      ? `${API_URL}/books/${params.bookId}.json?auth=${encodeURIComponent(token)}`
      : `${API_URL}/books/${params.bookId}.json`;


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

}