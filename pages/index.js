
import { useEffect, useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:8000")
      .then(res => res.json())
      .then(data => setStatus(data.status));
  }, []);

  return (
    <div style={{padding: 40}}>
      <h1>GreenPulse AI Dashboard</h1>
      <p>Backend Status: {status}</p>
    </div>
  );
}
