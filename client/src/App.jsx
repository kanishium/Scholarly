import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');
  const fetchData = async () => {
    try {
      const response = await axios.get('/api/test');
      setMessage(response.data.message);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <>
      <div>
        <button onClick={fetchData}>Call API</button>
        <p>{message}</p>
      </div>
    </>
  )
}

export default App
