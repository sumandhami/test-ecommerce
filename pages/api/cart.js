import cartOperations from '../../data/cart.js';

export default function handler(req, res) {
  const { method } = req;

  switch (method) {
    case 'GET':
      // Get cart contents
      const cart = cartOperations.getCart();
      const total = cartOperations.getTotal();
      res.status(200).json({ items: cart, total });
      break;

    case 'POST':
      // Add item to cart
      const itemToAdd = req.body;
      if (!itemToAdd || !itemToAdd.id) {
        return res.status(400).json({ error: 'Invalid item data' });
      }
      
      const updatedCart = cartOperations.addToCart(itemToAdd);
      const newTotal = cartOperations.getTotal();
      res.status(200).json({ items: updatedCart, total: newTotal });
      break;

    case 'PUT':
      // Update item quantity
      const { itemId, quantity } = req.body;
      if (!itemId || quantity < 0) {
        return res.status(400).json({ error: 'Invalid update data' });
      }
      
      const cartAfterUpdate = cartOperations.updateQuantity(itemId, quantity);
      const totalAfterUpdate = cartOperations.getTotal();
      res.status(200).json({ items: cartAfterUpdate, total: totalAfterUpdate });
      break;

    case 'DELETE':
      // Remove item or clear cart
      const { itemId: removeItemId, clearAll } = req.body;
      
      if (clearAll) {
        // Clear entire cart (checkout)
        const clearedCart = cartOperations.clearCart();
        res.status(200).json({ items: clearedCart, total: 0, message: 'Order placed successfully' });
      } else if (removeItemId) {
        // Remove specific item
        const cartAfterRemoval = cartOperations.removeFromCart(removeItemId);
        const totalAfterRemoval = cartOperations.getTotal();
        res.status(200).json({ items: cartAfterRemoval, total: totalAfterRemoval });
      } else {
        res.status(400).json({ error: 'Invalid delete request' });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}