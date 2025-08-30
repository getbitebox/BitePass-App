import { useState } from 'react';
 
export default function Home() {
  const [balance, setBalance] = useState(450);
  const [walletAdded, setWalletAdded] = useState(false);
  const restaurants = [
    { name: 'UberEats', discount: '15%', savings: '$12' },
    { name: 'Local Pizza', discount: '20%', savings: '$8' },
    { name: 'Chipotle', discount: '12%', savings: '$5' }
  ];
 
  const addToWallet = async () => {
    try {
      const response = await fetch('/api/create-wallet-pass', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          balance: balance, 
          studentName: 'John Doe' 
        })
      });
      const result = await response.json();
      if (result.success) {
        setWalletAdded(true);
        alert('✅ Meal Plan Card added to Apple Wallet!');
      }
    } catch (error) {
      alert('Error adding to wallet');
    }
  };
 
  const payWithMealPlan = (restaurant) => {
    alert(`💳 Paid at ${restaurant.name} using Apple Wallet!\n💰 You saved ${restaurant.savings}\n📱 Wallet balance updated automatically`);
    setBalance(balance - 25);
  };
 
  return (
<div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto', fontFamily: 'Arial' }}>
<h1 style={{ textAlign: 'center', color: '#007AFF' }}>FlexMeal</h1>
      {/* Balance Card */}
<div style={{ backgroundColor: '#007AFF', color: 'white', padding: '20px', borderRadius: '15px', textAlign: 'center', marginBottom: '20px' }}>
<h2>💳 Meal Plan Balance</h2>
<div style={{ fontSize: '36px' }}>${balance}</div>
<div style={{ fontSize: '14px', opacity: '0.8' }}>New York University</div>
</div>
 
      {/* Add to Wallet Button */}
<button 
        onClick={addToWallet}
        style={{ 
          width: '100%', 
          backgroundColor: walletAdded ? '#34C759' : '#000000', 
          color: 'white', 
          padding: '15px', 
          borderRadius: '10px', 
          border: 'none', 
          fontSize: '16px', 
          marginBottom: '30px' 
        }}
>
        {walletAdded ? '✅ Added to Apple Wallet' : '📱 Add Card to Apple Wallet'}
</button>
 
      {/* Restaurant List */}
<h3>🍕 Pay at Restaurants:</h3>
      {restaurants.map((restaurant, index) => (
<div key={index} style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '15px', marginBottom: '10px', backgroundColor: '#f9f9f9' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
<div>
<strong>{restaurant.name}</strong>
<div style={{ color: 'green', fontSize: '14px' }}>{restaurant.discount} off • Save {restaurant.savings}</div>
</div>
<button 
              onClick={() => payWithMealPlan(restaurant)}
              style={{ backgroundColor: '#FF6B35', color: 'white', padding: '8px 16px', borderRadius: '5px', border: 'none' }}
>
              Pay with Wallet
</button>
</div>
</div>
      ))}
      {/* Demo Info */}
<div style={{ textAlign: 'center', marginTop: '30px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '10px' }}>
<h4>💡 How it works:</h4>
<p style={{ fontSize: '14px' }}>1. Add your meal plan to Apple Wallet<br/>
        2. Pay at any partner restaurant<br/>
        3. Get automatic discounts<br/>
        4. Balance updates in real-time</p>
</div>
</div>
  );
}
