import { render, screen, waitFor } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { describe, expect, vi } from 'vitest';
import BookDetailsPage from '../pages/BookDetailsPage';

vi.mock('../hooks/useAuth', () => ({
    default: () => ({ user: { uid: 'test-user-123' }, isAuthenticated: true }),
}));



const mockBookData = [
    {
        id: "124",
        addedby: 'test-user-123',
        title: "Sunrise on the Reaping",
        author: "Suzanne Collins",
        description: "When you've been set up to lose everything you love, what is there left to fight for?",
        genre: "Young Adult",
        status: "Available",
        condition: "Like New"
    },
];

let resolveAction;
const actionSpy = vi.fn(
    () =>
        new Promise((resolve) => {
            resolveAction = resolve;
        })
);

function renderRoute(loaderData = mockBookData, pageData = { favoriteIds: [], reviews: [] }) {

    const routes = [
        {
            path: "/browse_books/:id",
            id: "book-detail",
            loader: () => loaderData[0],
            children: [
                {
                    index: true,
                    element: <BookDetailsPage />,
                    loader: () => pageData,
                    action: actionSpy
                },
            ],
        },
    ];

    const router = createMemoryRouter(routes, { initialEntries: ["/browse_books/124"] });
    return render(<RouterProvider router={router} />);
}


describe("BookDeatilsPage Component", () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("Renders Book Details", async () => {

        //Arrange
        renderRoute(mockBookData);

        //Act
        //Assert
        const titleElement = await screen.findByText("Sunrise on the Reaping", { exact: false });
        const authorElement = await screen.queryByText("Suzanne Collins", { exact: false });
        const descriptionElement = await screen.queryByText("When you've been set up to lose everything you love, what is there left to fight for?", { exact: false });
        const genreElement = await screen.queryByText("Young Adult", { exact: false });
        const statusElement = await screen.queryByText("Available");
        const reviewElement = await screen.queryByText("Reader Reviews")
        expect(titleElement).toBeInTheDocument();
        expect(authorElement).toBeInTheDocument();
        expect(descriptionElement).toBeInTheDocument();
        expect(genreElement).toBeInTheDocument();
        expect(statusElement).toBeInTheDocument();
        expect(reviewElement).toBeInTheDocument();
    });


    describe("BookDetailsPage Favorite Toggle Button", () => {

        test("Toggle Favorite Button On", async () => {
            //Arrange
            renderRoute(mockBookData);
            //Act/assert
            const buttonElement = await screen.findByRole('button', { name: /add to favorites/i });
            expect(buttonElement).toHaveAttribute('aria-pressed', 'false');
            expect(buttonElement).toHaveTextContent('♡');
            expect(buttonElement).not.toBeDisabled();

            await userEvent.click(buttonElement);

            expect(actionSpy).toHaveBeenCalledTimes(1);
            const [{ request }] = actionSpy.mock.calls[0];
            const formData = await request.formData();
            expect(formData.get('intent')).toBe('addFavorite');
        });

        test("Toggle Favorite Button Off", async () => {
            //Arrange
            renderRoute(mockBookData, { favoriteIds: ['124'], reviews: [] });
            //Act
            const buttonElement = await screen.findByRole('button', { name: /remove from favorites/i });
            expect(buttonElement).toHaveAttribute('aria-pressed', 'true');
            expect(buttonElement).toHaveTextContent('♥');
            expect(buttonElement).not.toBeDisabled();

            await userEvent.click(buttonElement);

            expect(actionSpy).toHaveBeenCalledTimes(1);
            const [{ request }] = actionSpy.mock.calls[0];
            const formData = await request.formData();
            expect(formData.get('intent')).toBe('removeFavorite');
        });
    });
    describe("BookDetailPage Status Changes", () => {
        test("Borrow Book", async () => {
            //Arrange
            actionSpy.mockResolvedValueOnce({ message: 'Book successfully borrowed!' });
            renderRoute(mockBookData);
            //Act
            const buttonElement = await screen.findByRole('button', { name: /Borrow/i });

            await userEvent.click(buttonElement);
            await expect(actionSpy).toHaveBeenCalledTimes(1);
            const [{ request }] = actionSpy.mock.calls[0];
            const formData = await request.formData();

            expect(formData.get('intent')).toBe('borrow');
            resolveAction({ message: 'Book successfully borrowed!' });
            const titleElement = await screen.queryByText("Book successfully borrowed!", { exact: false });
            const statusElement = await screen.queryByText("Borrowed", { exact: false });
            expect(titleElement).toBeInTheDocument();
            expect(statusElement).toBeInTheDocument();



        });

        test("Return Book", async () => {
            //Arrange
            actionSpy.mockResolvedValueOnce({ message: 'Book successfully returned!' });
            const borrowedBookData = [
                {
                    ...mockBookData[0],
                    status: "Borrowed",
                    currentBorrowerId: "test-user-123", // must match your mocked user.uid
                },
            ];
            renderRoute(borrowedBookData);
            //Act
            const buttonElement = await screen.findByRole('button', { name: /Return Book/i });

            await userEvent.click(buttonElement);
            await expect(actionSpy).toHaveBeenCalledTimes(1);
            const [{ request }] = actionSpy.mock.calls[0];
            const formData = await request.formData();

            expect(formData.get('intent')).toBe('return');
            resolveAction({ message: 'Book successfully returned!' });
            const titleElement = await screen.queryByText("Book successfully returned!", { exact: false });
            const statusElement = await screen.queryByText("Available", { exact: false });
            expect(titleElement).toBeInTheDocument();
            expect(statusElement).toBeInTheDocument();
        });

        test("Borrowed Book Unavailable", async () => {
            //Arrange
            actionSpy.mockResolvedValueOnce({ message: 'Book successfully returned!' });
            const borrowedBookData = [
                {
                    ...mockBookData[0],
                    status: "Borrowed",
                    currentBorrowerId: "other-user-123", // must match your mocked user.uid
                },
            ];
            renderRoute(borrowedBookData);
            //Act
            const buttonElement = await screen.findByRole('button', { name: /Currently Unavailable/i });
            const statusElement = await screen.queryByText("Borrowed", { exact: false });
            expect(buttonElement).toBeDisabled();
            expect(statusElement).toBeInTheDocument();
        });
    });

    describe("BookDetailsPage Reviews", () => {
        test("Add a review with comment", async () => {
            //Arrange
            renderRoute(mockBookData, { favoriteIds: [], reviews: [] });
            //Act
            const addElement = await screen.findByRole("button", { name: /addReview/ })
            await userEvent.click(addElement);

            const ratingElement = await screen.findByText("Select a rating");
            const reviewElement = await screen.queryByText("Your Review (optional)", { exact: false });

            //Assert
            expect(ratingElement).toBeInTheDocument();
            expect(reviewElement).toBeInTheDocument();

            //Act
            const ratingSelect = await screen.findByRole("combobox", { name: /select-rating/ });
            const commentInput = await screen.findByRole("textbox", { name: /comment/ })
            const submitElement = await screen.findByRole("button", { name: /Submit Review/i})
            await userEvent.selectOptions(ratingSelect, "★★★★ - Very Good")
            await userEvent.type(commentInput, "Good Book");

            await userEvent.click(submitElement);
            //Assert    
            await expect(actionSpy).toHaveBeenCalledTimes(1);
            const [{ request }] = actionSpy.mock.calls[0];
            const formData = await request.formData();

            expect(formData.get('intent')).toBe('addReview');
            expect(formData.get('bookId')).toBe('124');
            expect(formData.get('rating')).toBe('4');
            expect(formData.get('comment')).toBe('Good Book');

        });

        test("Add a review requires rating", async () => {
            //Arrange
            renderRoute(mockBookData, { favoriteIds: [], reviews: [] });
            //Act
            const addElement = await screen.findByRole("button", { name: /addReview/i})
            await userEvent.click(addElement);

            const ratingElement = await screen.findByText("Select a rating");
            const reviewElement = await screen.queryByText("Your Review (optional)", { exact: false });

            //Assert
            expect(ratingElement).toBeInTheDocument();
            expect(reviewElement).toBeInTheDocument();

            //Act
            const commentInput = await screen.findByRole("textbox", { name: /comment/i})
            const submitElement = await screen.findByRole("button", { name: /Submit Review/i})

            await userEvent.type(commentInput, "Good Book");

            await userEvent.click(submitElement);
            expect(actionSpy).not.toHaveBeenCalled();

        });

        test("Edit a review", async () => {
            //Arrange
            renderRoute(mockBookData, { favoriteIds: [], reviews: [{ id: 'rev1', comment: "Good Book", createdAt: "1796368422972", rating: "4", userId: 'test-user-123' }] });
            //Act
            const editElement = await screen.findByRole("button", { name: /editReview/i})
            await userEvent.click(editElement);

            const ratingSelect = await screen.findByRole("combobox", { name: /select-rating/i });
            const commentInput = await screen.findByRole("textbox", { name: /comment/i });
            const submitElement = await screen.findByRole("button", { name: /Update Review/i})

            expect(ratingSelect).toHaveValue("4");
            expect(commentInput).toHaveValue("Good Book");

            await userEvent.selectOptions(ratingSelect, "★★★★★ - Excellent")
            await userEvent.click(submitElement);

            await expect(actionSpy).toHaveBeenCalledTimes(1);
            const [{ request }] = actionSpy.mock.calls[0];
            const formData = await request.formData();

            expect(formData.get('intent')).toBe('addReview');
            expect(formData.get('bookId')).toBe('124');
            expect(formData.get('rating')).toBe('5');
            expect(formData.get('comment')).toBe('Good Book');

        });
    });

});

