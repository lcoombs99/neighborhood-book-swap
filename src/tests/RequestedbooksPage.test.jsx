import { render, screen } from '@testing-library/react';
import RequestedBooksPage from '../pages/requestPages/RequestedBooksPage';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { describe } from 'vitest';
import BookRequestPage from '../pages/requestPages/BookRequestPage';
import RequestedBookDetailsPage from '../pages/requestPages/RequestedBookDetailsPage';

// https://stackoverflow.com/questions/75296685/unit-testing-useloaderdata-react-router-v6-loader-functions
const mockBookData = [{
    id: "123",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description: "Words",
    genre: "Fantasy"
},
{
    id: "124",
    title: "Sunrise on the Reaping",
    author: "Suzanne Collins",
    description: "Words",
    genre: "Young Adult"
},
];

function renderRoute(loaderData = mockBookData) {
    const routes = [{
        path: "requested_books",
        id: 'requested-books',
        element: <RequestedBooksPage />,
        loader: () => loaderData,
    },
    {
        path: "/requested_books/request",
        element: <BookRequestPage />
    },
    {
        path: "/requested_books/:id",
        id: "request-detail",
        element: <RequestedBookDetailsPage />,
        loader: () => mockBookData[0]
    },
    ];

    const router = createMemoryRouter(routes, { initialEntries: ["/requested_books"] });
    return render(<RouterProvider router={router} />);
}
describe("RequestedBookPage Component", () => {

    test("Renders the correct title for the requests page", async () => {

        //Arrange
        renderRoute(mockBookData);

        //Act

        //Assert
        const titleElement = await screen.findByText("Community Book Requests", { exact: false });
        expect(titleElement).toBeInTheDocument();
    });
    describe("RequestedBookPage Search component", () => {

        test("Filters Books by Title", async () => {

            //Arrange
            renderRoute(mockBookData);

            //Act
            const inputElement = await screen.findByRole("textbox", { name: /search-input/i })

            await userEvent.type(inputElement, "Hob")

            //Assert
            const titleElement1 = await screen.queryByText("The Hobbit", { exact: false });
            const titleElement2 = await screen.queryByText("Sunrise on the Reaping", { exact: false });
            expect(titleElement1).toBeInTheDocument();
            expect(titleElement2).not.toBeInTheDocument();
        });

        test("Informs user if not results matching the search are found", async () => {

            //Arrange
            renderRoute(mockBookData);

            //Act
            const inputElement = await screen.findByRole("textbox", { name: /search-input/i })

            await userEvent.type(inputElement, "Yes, No, or Maybe")

            //Assert
            const titleElement1 = await screen.queryByText("The Hobbit", { exact: false });
            const titleElement2 = await screen.queryByText("Sunrise on the Reaping", { exact: false });
            const titleElement = await screen.queryByText("0 books found", { exact: false });
            expect(titleElement1).not.toBeInTheDocument();
            expect(titleElement2).not.toBeInTheDocument();
            expect(titleElement).toBeInTheDocument();
        });

        test("Filters Books by Author", async () => {

            //Arrange
            renderRoute(mockBookData);

            //Act
            const inputElement = await screen.findByRole("textbox", { name: /search-input/i })

            await userEvent.type(inputElement, "Collins")

            //Assert
            const titleElement1 = await screen.queryByText("The Hobbit", { exact: false });
            const titleElement2 = await screen.queryByText("Sunrise on the Reaping", { exact: false });
            const authorElement = await screen.queryByText("Suzanne Collins", { exact: false });
            expect(titleElement1).not.toBeInTheDocument();
            expect(titleElement2).toBeInTheDocument();
            expect(authorElement).toBeInTheDocument();
        });
    });

    describe("RequestedBookPage Genre Filter Component", () => {

        test("Filters Books by Author", async () => {

            //Arrange
            renderRoute(mockBookData);

            //Act
            const inputElement = await screen.findByRole("combobox", { name: /genre-select/i })

            await userEvent.selectOptions(inputElement, "Fantasy")

            //Assert
            const titleElement1 = await screen.queryByText("The Hobbit", { exact: false });
            const titleElement2 = await screen.queryByText("Sunrise on the Reaping", { exact: false });

            expect(titleElement1).toBeInTheDocument();
            expect(titleElement2).not.toBeInTheDocument();

        });

        test("Informs user if not results matching the genre are found", async () => {

            //Arrange
            renderRoute(mockBookData);

            //Act
            const inputElement = await screen.findByRole("combobox", { name: /genre-select/i })

            await userEvent.selectOptions(inputElement, "Science Fiction")
            //Assert
            const titleElement1 = await screen.queryByText("The Hobbit", { exact: false });
            const titleElement2 = await screen.queryByText("Sunrise on the Reaping", { exact: false });
            const titleElement = await screen.queryByText("0 books found", { exact: false });
            expect(titleElement1).not.toBeInTheDocument();
            expect(titleElement2).not.toBeInTheDocument();
            expect(titleElement).toBeInTheDocument();
        });
    });

    test("Navigate to Request Book Form when + Request a Book button is clicked", async () => {
        //Arrange
        renderRoute();
        //Act
        const buttonElement = await screen.findByRole("link", { name: /Request-Book/i })

        await userEvent.click(buttonElement);

        //Assert
        const titleElement = await screen.findByText("Request a book you would like to see", { exact: false });
        expect(titleElement).toBeInTheDocument();
    });
    
    test("Navigate to Details page when Book is Clicked", async () => {
        //Arrange
        renderRoute();
        //Act
        const buttonElement = await screen.findByRole("link", { name: /The Hobbit/i })

        await userEvent.click(buttonElement);

        //Assert
        const titleElement = await screen.queryByText("The Hobbit", { exact: false });
        const authorElement = await screen.queryByText("J.R.R. Tolkien", { exact: false });
        const descriptionElement = await screen.queryByText("words", { exact: false });
        const genreElement = await screen.queryByText("Fantasy", { exact: false });
        expect(titleElement).toBeInTheDocument();
        expect(authorElement).toBeInTheDocument();
        expect(descriptionElement).toBeInTheDocument();
        expect(genreElement).toBeInTheDocument();
    });
});