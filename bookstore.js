const books = [
    {
        id: 1,
        title: "Fight club",
        author: "Chuck Palahniuk",
        price: 129,
        stock: 5,
    },
    {
        id: 2,
        title: "Fable for the End of the World",
        author: "Ava Reid",
        price: 145,
        stock: 3,
    },
    {
        id: 3,
        title: "The Dark",
        author: " James Herbert",
        price: 109,
        stock: 8,
    },
    {
        id: 4,
        title: "The Marketer",
        author: "Antonio La Matina",
        price: 160,
        stock: 6,
    },
    {
        id: 5,
        title: "The Relic Guild",
        author: "Edward Cox",
        price: 125,
        stock: 4,
    },
];

let cart = [];

const searchBooks = (query) => {
    if (!query) return [];
    const lower = query.toLowerCase();
    return books.filter(
        (book) =>
            book.title.toLowerCase().includes(lower) ||
            book.author.toLowerCase().includes(lower)
    );
};

const addToCart = (bookId, quantity) => {
    const book = books.find((b) => b.id === bookId);
    if (!book) throw new Error("Book not found");
    if (quantity <= 0) throw new Error("Quantity must be positive");
    if (book.stock < quantity) throw new Error("Not enough stock");

    const existing = cart.find((item) => item.book.id === bookId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ book, quantity });
    }
    return cart;
};

const calculateTotal = (cart) => {
    if (!cart || cart.length === 0) return 0;
    const total = cart.reduce(
        (sum, item) => sum + item.book.price * item.quantity,
        0
    );

    return total;
};

const processPayment = (cartTotal, paymentMethod) => {
    if (cartTotal <= 0) throw new Error("Invalid total amount");
    if (!paymentMethod) throw new Error("Payment method required");

    const success = Math.random() > 0.1; // 90% success rate
    const transactionId = "TXN-" + Math.floor(Math.random() * 1000000);

    return { success, transactionId };
};

const updateInventory = (cart) => {
    for (const item of cart) {
        const book = books.find((b) => b.id === item.book.id);
        if (!book) throw new Error("Book not found");
        if (book.stock < item.quantity)
            throw new Error(`Out of stock: ${book.title}`);
        book.stock -= item.quantity;
    }
    return books;
};

const completePurchase = (searchQuery, bookId, quantity, paymentMethod) => {
    const found = searchBooks(searchQuery);
    if (found.length === 0) throw new Error("No books found");

    const updatedCart = addToCart(bookId, quantity);
    const total = calculateTotal(updatedCart);
    const paymentResult = processPayment(total, paymentMethod);

    if (!paymentResult.success) throw new Error("Payment failed");

    updateInventory(updatedCart);

    const confirmation = {
        message: "Purchase successful!",
        total,
        transactionId: paymentResult.transactionId,
        items: updatedCart.map((item) => ({
            title: item.book.title,
            quantity: item.quantity,
            price: item.book.price,
        })),
    };

    cart = [];

    return confirmation;
};

export {
    books,
    cart,
    searchBooks,
    addToCart,
    calculateTotal,
    processPayment,
    updateInventory,
    completePurchase,
};
