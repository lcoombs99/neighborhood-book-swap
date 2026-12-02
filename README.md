# Remaining Tasks

## Pages
- [ ] Style Home Page
## Forms
- [ ] Reviews
- [ ] Borrow/Return books
  1. a book is Available
  2. A logged in user clicks 'Borrow'
  3. Book becomes 'borrowed'
  4. The user's profie shows the borrowed book
  5. When book is returned, its status becomes Available again
```json
    {
      "status": "Borrowed",
      "currentBorrowerId": "firebase-user-id",
      "borrowedAt": "Date.now()"
    } 
```
```json
    {
      "status": "Available",
      "currentBorrowerId": null,
      "borrowedAt": null
    } 
```
## Api calls
- [ ] get user waitlist
## Testing
