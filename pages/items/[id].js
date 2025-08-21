import { useRouter } from 'next/router';
import { useState } from 'react';
import Link from 'next/link';
import sportsItems from '../../data/items.js';

export default function ItemDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState('');

  const item = sportsItems.find(item => item.id === parseInt(id));

  if (!item) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
        <h1>Item not found</h1>
        <Link href="/">
          <button style={{ 
            backgroundColor: '#007bff', 
            color: 'white', 
            padding: '10px 20px', 
            border: 'none', 
            borderRadius: '5px',
            cursor: 'pointer'
          }}>
            Back to Home
          </button>
        </Link>
      </div>
    );
  }

  const addToCart = async () => {
    setIsAdding(true);
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(item),
      });

      if (response.ok) {
        setMessage('Item added to cart!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Error adding item to cart');
      }
    } catch (error) {
      setMessage('Error adding item to cart');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <nav style={{ marginBottom: '30px' }}>
        <Link href="/" style={{ 
          backgroundColor: '#6c757d', 
          color: 'white', 
          padding: '8px 16px', 
          textDecoration: 'none', 
          borderRadius: '5px',
          marginRight: '10px'
        }}>
          ← Back to Home
        </Link>
        <Link href="/cart" style={{ 
          backgroundColor: '#007bff', 
          color: 'white', 
          padding: '8px 16px', 
          textDecoration: 'none', 
          borderRadius: '5px'
        }}>
          View Cart
        </Link>
      </nav>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <img 
            src={item.image} 
            alt={item.name}
            style={{ 
              width: '100%', 
              height: '400px', 
              objectFit: 'cover', 
              borderRadius: '8px',
              border: '1px solid #ddd'
            }}
          />
        </div>
        
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ marginBottom: '15px', fontSize: '2.2rem' }}>{item.name}</h1>
          <p style={{ 
            backgroundColor: '#e9ecef', 
            padding: '5px 10px', 
            borderRadius: '15px', 
            display: 'inline-block',
            marginBottom: '15px',
            fontSize: '0.9rem'
          }}>
            {item.category}
          </p>
          
          <p style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: '#007bff', 
            marginBottom: '20px' 
          }}>
            ${item.price}
          </p>
          
          <p style={{ 
            lineHeight: '1.6', 
            marginBottom: '20px',
            fontSize: '1.1rem'
          }}>
            {item.description}
          </p>
          
          <p style={{ 
            marginBottom: '25px',
            color: item.inStock > 0 ? '#28a745' : '#dc3545',
            fontWeight: 'bold'
          }}>
            {item.inStock > 0 ? `${item.inStock} in stock` : 'Out of stock'}
          </p>

          <button
            onClick={addToCart}
            disabled={isAdding || item.inStock === 0}
            style={{
              backgroundColor: item.inStock === 0 ? '#6c757d' : '#28a745',
              color: 'white',
              padding: '15px 30px',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1.1rem',
              cursor: item.inStock === 0 ? 'not-allowed' : 'pointer',
              width: '100%',
              marginBottom: '15px'
            }}
          >
            {isAdding ? 'Adding...' : item.inStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {message && (
            <p style={{ 
              color: message.includes('Error') ? '#dc3545' : '#28a745',
              fontWeight: 'bold',
              textAlign: 'center'
            }}>
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}