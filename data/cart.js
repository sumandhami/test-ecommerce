// In-memory cart storage
let cart = [];

const cartOperations = {
  getCart: () => cart,
  
  addToCart: (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    return cart;
  },
  
  removeFromCart: (itemId) => {
    cart = cart.filter(item => item.id !== itemId);
    return cart;
  },
  
  updateQuantity: (itemId, quantity) => {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
      item.quantity = Math.max(0, quantity);
      if (item.quantity === 0) {
        return cartOperations.removeFromCart(itemId);
      }
    }
    return cart;
  },
  
  clearCart: () => {
    cart = [];
    return cart;
  },
  
  getTotal: () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
};

export default cartOperations;