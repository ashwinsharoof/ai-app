import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('api/data')
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      });
  }, []);
  return (
    <>
      <p className="font-bold p-2">{message}</p>
      <button className="bg-blue-500 text-white p-2 rounded">Click me</button>
    </>
  );
}

export default App;
