# Neighboorhood Book Swap

## Features
1. Browse available books
2. View individual book details
3. Add a book (users only)
4. Edit and delete books (users only)
5. Borrow and return books (users only)
6. User profile (users only)
7. Favorite books (users only)
8. Add and Edit book reviews (users only)
9. Display reviews

## Pages
- Home Page
- Authentication Page
- Profile Page
- Error Page
- Browse Books Page
- Book Details Page
- Add Book Page
- Edit Book Page
## Forms
- Add a Book
- Edit Book
- Delete Book
- Borrow Book
- Return Book
- Review Form (Add/Edit)
- Favorites Toggle
- Authentication Create/Login

## Api calls

## Testing
### Manual Tests Prior to delivery
1. Create Account
2. Login
3. Routing
   - Main Navigation buttons work
     - Home
     - Browse
     - Profile
     - Login/Logout
   - URL params
     - Book Details Page
     - Edit Book
     - Authentication (mode)
4. Authentication
      Always Allowed: 
      - Home Page 
      - Authentication Page 
      - Browse Books Page
      - Book Details Page
      Protected Pages:
      - Profile Page
      - Add Book Page
      - Edit Book Page
      Protected Actions:
      - Book Details Page
        - Toggle Favorites (Add/Remove user favorite)
        - Borrow
        - Add a Review
        - Edit a review
        - Edit Book
        - Delete Book
      - Browse Books Page
        - Add a Book
6. Adding a book. 
   - Field validation works
   - Successful Save shows book in collection without a refresh
7. Editing a book. 
   - Field validation works
   - Successful save shows updated information without refresh
8. Borrowing and returning a book.
   - User may borrow if book is available
   - User may not borrow if unavailable
   - Badge in upper left and Borrow button reflect book status without refresh
   - Only user who borrowed book may return it
   - Borrowed books display on user's profile page
9. Adding and editing a review.
   - One review per user.
   - User may update only their own review
   - Reviews show up on page without refresh after save
10. Favorite toggling.
   - When clicked, the book is added to the user's profile and indicated by filled icon
   - Clicking again removes from user favorites
11. Browse Books: Search and Filters