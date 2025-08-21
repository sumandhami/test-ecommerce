import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      setCart(data.items);
      setTotal(data.total);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    try {
      const response = await fetch('/api/cart', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ itemId, quantity: newQuantity }),
      });

      if (response.ok) {
        fetchCart(); // Refresh cart data
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeItem = async (itemId) => {
    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ itemId }),
      });

      if (response.ok) {
        fetchCart(); // Refresh cart data
      }
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const checkout = async () => {
    try {
      const response = await fetch('/api/cart', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ clearAll: true }),
      });

      if (response.ok) {
        setMessage('Order placed successfully! Thank you for your purchase.');
        fetchCart(); // Refresh cart data
        setTimeout(() => setMessage(''), 5000);
      }
    } catch (error) {
      setMessage('Error placing order. Please try again.');
      setTimeout(() => setMessage(''), 5000);
    }
  };

  if (isLoading) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
        <h1>Loading cart...</h1>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '15px' }}>Shopping Cart</h1>
        <Link href="/" style={{ 
          backgroundColor: '#6c757d', 
          color: 'white', 
          padding: '10px 20px', 
          textDecoration: 'none', 
          borderRadius: '5px'
        }}>
          ← Continue Shopping
        </Link>
      </header>

      {message && (
        <div style={{ 
          backgroundColor: message.includes('Error') ? '#f8d7da' : '#d4edda',
          color: message.includes('Error') ? '#721c24' : '#155724',
          padding: '15px',
          borderRadius: '5px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          {message}
        </div>
      )}

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h2>Your cart is empty</h2>
          <p style={{ marginBottom: '20px' }}>Add some items to get started!</p>
          <Link href="/">
            <button style={{ 
              backgroundColor: '#007bff', 
              color: 'white', 
              padding: '12px 24px', 
              border: 'none', 
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '1.1rem'
            }}>
              Shop Now
            </button>
          </Link>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '30px' }}>
            {cart.map(item => (
              <div key={item.id} style={{ 
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '20px',
                marginBottom: '15px',
                display: 'flex',
                gap: '20px',
                alignItems: 'center',
                flexWrap: 'wrap'
              }}>
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{ 
                    width: '100px', 
                    height: '100px', 
                    objectFit: 'cover', 
                    borderRadius: '5px' 
                  }}
                />
                
                <div style={{ flex: '1', minWidth: '200px' }}>
                  <h3 style={{ marginBottom: '5px' }}>{item.name}</h3>
                  <p style={{ color: '#666', marginBottom: '10px' }}>{item.category}</p>
                  <p style={{ fontWeight: 'bold', color: '#007bff' }}>${item.price}</p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      width: '30px',
                      height: '30px',
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  
                  <span style={{ 
                    padding: '5px 15px', 
                    border: '1px solid #ddd', 
                    borderRadius: '3px',
                    minWidth: '50px',
                    textAlign: 'center'
                  }}>
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      width: '30px',
                      height: '30px',
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                </div>
                
                <div style={{ textAlign: 'right', minWidth: '80px' }}>
                  <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      padding: '5px 10px',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '20px', 
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h2 style={{ marginBottom: '15px' }}>
              Total: ${total.toFixed(2)}
            </h2>
            <button
              onClick={checkout}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                padding: '15px 30px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '1.2rem',
                cursor: 'pointer'
              }}
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}