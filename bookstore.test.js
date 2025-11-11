import {
    books,
    cart,
    searchBooks,
    addToCart,
    calculateTotal,
    processPayment,
    completePurchase,
} from "./bookstore.js";

describe("Bookstore Core Functions", () => {
    beforeEach(() => {
        books[0].stock = 5;
        books[1].stock = 3;
        books[2].stock = 8;
        books[3].stock = 6;
        books[4].stock = 4;
        cart.length = 0;
    });

    test("searchBooks returns matching books by title", () => {
        const results = searchBooks("Fight club");
        expect(results.length).toBe(1);
        expect(results[0].title).toBe("Fight club");
    });

    test("searchBooks returns matching books by author", () => {
        const results = searchBooks("Chuck Palahniuk");
        expect(results.length).toBe(1);
        expect(results[0].title).toBe("Fight club");
    });

    test("addToCart adds book and quantity correctly", () => {
        const newCart = addToCart(2, 2);
        expect(newCart.length).toBe(1);
        expect(newCart[0].quantity).toBe(2);
        expect(newCart[0].book.title).toBe("Fable for the End of the World");
    });

    test("calculateTotal computes correct subtotal without tax", () => {
        addToCart(1, 2);
        addToCart(2, 1);
        const total = calculateTotal(cart);
        expect(total).toBe(403);
    });

    test("processPayment returns success object", () => {
        const result = processPayment(100, "swish");
        expect(result).toHaveProperty("success");
        expect(result).toHaveProperty("transactionId");
    });

    test("completePurchase integration works", () => {
        const confirmation = completePurchase("Dark", 3, 2, "credit_card");

        expect(confirmation).toHaveProperty("message", "Purchase successful!");
        expect(confirmation.items[0].title).toBe("The Dark");
        expect(confirmation.total).toBe(218);

        const book = books.find((b) => b.id === 3);
        expect(book.stock).toBe(6);
    });

    test("completePurchase throws error for insufficient stock", () => {
        expect(() => completePurchase("Marketer", 4, 100, "swish")).toThrow(
            "Not enough stock"
        );
    });
});
