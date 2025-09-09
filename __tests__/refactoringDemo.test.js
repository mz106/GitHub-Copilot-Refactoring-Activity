const { calculateItemPrice, processOrder } = require("../refactoringDemo");

describe("calculateItemPrice", () => {
  it("applies 10% discount for books", () => {
    expect(calculateItemPrice({ type: "book", price: 20 })).toBe(18);
  });

  it("applies 20% markup for electronics", () => {
    expect(calculateItemPrice({ type: "electronics", price: 100 })).toBe(120);
  });

  it("returns price for clothing", () => {
    expect(calculateItemPrice({ type: "clothing", price: 50 })).toBe(50);
  });

  it("returns price for unknown type", () => {
    expect(calculateItemPrice({ type: "other", price: 10 })).toBe(10);
  });
});

describe("processOrder", () => {
  it("calculates total for mixed items", () => {
    const order = {
      customerName: "Jane Doe",
      items: [
        { type: "book", price: 10 },
        { type: "electronics", price: 50 },
        { type: "clothing", price: 40 },
        { type: "other", price: 5 },
      ],
    };
    // 10*0.9 + 50*1.2 + 40 + 5 = 9 + 60 + 40 + 5 = 114
    expect(processOrder(order)).toBe(114);
  });

  it("returns 0 for empty items", () => {
    const order = { customerName: "Empty", items: [] };
    expect(processOrder(order)).toBe(0);
  });
});
