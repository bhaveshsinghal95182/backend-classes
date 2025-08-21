import { EventEmitter } from "node:events";

const orderProcessor = new EventEmitter();

orderProcessor.on("start", () => {
  console.log("🚀 Order processing started");
});

orderProcessor.on("process", (orderId) => {
  console.log(`⚙️  Processing order: ${orderId}`);
});

orderProcessor.on("placeOrder", (orderDetails) => {
  console.log(
    `📝 Order placed: ${orderDetails.item} - Quantity: ${orderDetails.quantity}`
  );
});

orderProcessor.on("paymentAccepted", (amount) => {
  console.log(`💳 Payment accepted: $${amount}`);
});

orderProcessor.on("ship", (trackingNumber) => {
  console.log(`📦 Order shipped - Tracking: ${trackingNumber}`);
});

function processOrder(orderList) {
  orderProcessor.emit("start");

  const orderId = "ORD-" + Math.floor(Math.random() * 10000);
  orderProcessor.emit("process", orderId);

  orderProcessor.emit("placeOrder", orderList);

  orderProcessor.emit("paymentAccepted", 999.99);

  const trackingNumber = "TRK-" + Math.floor(Math.random() * 100000);
  orderProcessor.emit("ship", trackingNumber);

  console.log("✅ Order workflow completed!\n");
}

console.log("=== Order Processing System ===\n");
processOrder({
  item: "Laptop",
  quantity: 1,
});

setTimeout(() => {
  console.log("=== Processing Another Order ===\n");
  processOrder({
    item: "Smartphone",
    quantity: 2,
  });
}, 2000);
