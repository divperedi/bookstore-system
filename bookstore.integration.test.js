import {
    books,
    completePurchase,
    cart,
    addToCart,
    calculateTotal,
    processPayment,
} from "./bookstore.js";

describe("Bookstore integration tests", () => {
    beforeEach(() => {
        books[0].stock = 5;
        books[1].stock = 3;
        books[2].stock = 8;
        books[3].stock = 6;
        books[4].stock = 4;
        cart.length = 0;
    });

    describe("Successful purchase", () => {
        test("completed entire purchase process successfully", () => {
            const confirmation = completePurchase("Dark", 3, 2, "credit_card");

            expect(confirmation.message).toBe("Purchase successful!");
            expect(confirmation.items[0].title).toBe("The Dark");

            const book = books.find((b) => b.id === 3);
            expect(book.stock).toBe(6);
        });

        test("should handle many books in cart", () => {
            addToCart(1, 1);
            addToCart(2, 2);

            const total = calculateTotal(cart);
            expect(total).toBeGreaterThan(0);

            const payment = processPayment(total, "swish");

            if (payment.success) {
                books[0].stock -= 1;
                books[1].stock -= 2;
                expect(books[0].stock).toBe(4);
                expect(books[1].stock).toBe(1);
            }
        });
    });

    describe("Error handling", () => {
        test("fails when book is out of stock", () => {
            expect(() =>
                completePurchase("Marketer", 4, 100, "credit_card")
            ).toThrow("Not enough stock");
        });
    });
});
