//Create a function: getCartTotal(cart)
let cart = [
  { name: "Mouse", price: 500, qty: 2 },
  { name: "Keyboard", price: 1000, qty: 1 },
  { name: "Monitor", price: 10000, qty: 1 },
];
function getCartTotal(cart) {
  const total = cart.reduce((total, item) => {
    return total += (item.price * item.qty);
  }, 0);

  return total
}

console.log(getCartTotal(cart));
