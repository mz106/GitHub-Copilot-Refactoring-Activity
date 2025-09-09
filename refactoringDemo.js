function calculateItemPrice(item) {
  switch (item.type) {
    case "book":
      return item.price * 0.9;
    case "electronics":
      return item.price * 1.2;
    case "clothing":
      return item.price;
    default:
      return item.price;
  }
}

function processOrder(order) {
  const total = order.items.reduce(
    (sum, item) => sum + calculateItemPrice(item),
    0
  );
  console.log(`Order for ${order.customerName} has total: ${total}`);
  return total;
}

const order = {
  customerName: "John Doe",
  items: [
    { type: "book", price: 20 },
    { type: "electronics", price: 100 },
    { type: "clothing", price: 50 },
  ],
};

const total = processOrder(order);

module.exports = { calculateItemPrice, processOrder };
