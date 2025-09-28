import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./Header";

beforeAll(() => {
    jest.spyOn(console, "warn").mockImplementation((msg) => {
        if (msg.includes("React Router Future Flag Warning")) return;
        console.warn(msg);
    });
});

afterAll(() => {
    console.warn.mockRestore();
});

describe("Header Component", () => {
    test("renders logo and title", () => {
        render(
            <MemoryRouter >
                <Header cart={[]} />
            </MemoryRouter >
        );

        expect(screen.getByText("EEKart")).toBeInTheDocument();
        expect(screen.getByAltText("EEKart Logo")).toBeInTheDocument();
    });

    test("renders navigation links", () => {
        render(
            <MemoryRouter>
                <Header cart={[]} />
            </MemoryRouter>
        );
        screen.debug()
        expect(screen.getByRole('link', { name: /cart/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();

    });

    test("shows correct cart count", () => {
        const mockCart = [{ id: 1 }, { id: 2 }]; // 2 items
        render(
            <MemoryRouter>
                <Header cart={mockCart} />
            </MemoryRouter>
        );

        expect(screen.getByText("2")).toBeInTheDocument();
    });
});
