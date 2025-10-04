import React, { useState } from 'react'
import './NewsLetter.css'
import { backend_url } from '../../App'

const NewsLetter = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = async () => {
    if (!name.trim()) {
      setMessage('Please enter your name');
      return;
    }

    if (!email.trim()) {
      setMessage('Please enter your email');
      return;
    }

    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    setMessage('');

    try {
      console.log('Sending subscription request to:', `${backend_url}/subscribe`);
      const response = await fetch(`${backend_url}/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name }),
      });

      console.log('Response status:', response.status);
      const result = await response.json();
      console.log('Response data:', result);
      
      if (result.success) {
        setMessage('🎉 Subscription successful! Check your email for exclusive promo codes.');
        setEmail('');
        setName('');
      } else {
        setMessage(result.error || 'Subscription failed. Please try again.');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      setMessage('Backend server not running. Please ensure server is started on port 4000.');
    }

    setIsLoading(false);
  };

  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Subscribe to our newsletter and get exclusive promo codes!</p>
      <div className='newsletter-form'>
        <input 
          type="text" 
          placeholder='Your name' 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="email" 
          placeholder='Your email id' 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button 
          onClick={handleSubscribe} 
          disabled={isLoading}
        >
          {isLoading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {message && (
        <div className={`newsletter-message ${message.includes('🎉') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  )
}

export default NewsLetter
