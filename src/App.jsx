import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer); // Cleanup
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontSize: "30px" }}>
      <h2>Jam Digital</h2>
      <p>{time}</p>
    </div>
  );
}

export default App;
