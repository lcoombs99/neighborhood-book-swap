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

  // ---------------- ADD BOOK TO FAVORITES -----------------

  // ------------- REMOVE BOOK FROM FAVORITES ---------------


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

  // We'll add borrow and return handling here next.
}