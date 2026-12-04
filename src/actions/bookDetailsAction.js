import { redirect } from 'react-router-dom';
import { API_URL } from '../utils/constants.js';
import { auth } from '../firebase.js';

export async function bookDetailsAction({ request, params }) {
  const formData = await request.formData(); // gets hidden 'intent' field
  const intent = formData.get('intent'); // Identify form using 'intent' to determine correct operation

  const user = auth.currentUser

  if (!user) {
    return redirect('/authentication?mode=login');
  }

  const token = await user.getIdToken();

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
      currentBorrowerId: user.uid,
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

    const updatedBook = await response.json();

console.log('Borrow response:', updatedBook);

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
      book.currentBorrowerId !== user.uid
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

  // ---------------- ADD BOOK TO FAVORITES -----------------

  // ------------- REMOVE BOOK FROM FAVORITES ---------------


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

  // We'll add borrow and return handling here next.
}