import Link from 'next/link';
import sportsItems from '../data/items.js';

export default function Home() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>SportZone</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Your one-stop shop for sports equipment</p>
        <nav style={{ marginTop: '20px' }}>
          <Link href="/cart" style={{ 
            backgroundColor: '#007bff', 
            color: 'white', 
            padding: '10px 20px', 
            textDecoration: 'none', 
            borderRadius: '5px',
            marginLeft: '10px'
          }}>
            View Cart
          </Link>
        </nav>
      </header>

      <main>
        <h2 style={{ marginBottom: '30px', fontSize: '2rem' }}>Featured Products</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '20px' 
        }}>
          {sportsItems.map(item => (
            <div key={item.id} style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '20px',
              backgroundColor: '#f9f9f9'
            }}>
              <img 
                src={item.image} 
                alt={item.name}
                style={{ 
                  width: '100%', 
                  height: '200px', 
                  objectFit: 'cover', 
                  borderRadius: '5px',
                  marginBottom: '15px'
                }}
              />
              <h3 style={{ marginBottom: '10px', fontSize: '1.3rem' }}>{item.name}</h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>{item.category}</p>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#007bff', marginBottom: '15px' }}>
                ${item.price}
              </p>
              <p style={{ marginBottom: '15px', fontSize: '0.9rem' }}>
                {item.description.length > 100 ? 
                  item.description.substring(0, 100) + '...' : 
                  item.description
                }
              </p>
              <Link href={`/items/${item.id}`}>
                <button style={{ 
                  backgroundColor: '#28a745', 
                  color: 'white', 
                  padding: '10px 15px', 
                  border: 'none', 
                  borderRadius: '5px',
                  cursor: 'pointer',
                  width: '100%'
                }}>
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}