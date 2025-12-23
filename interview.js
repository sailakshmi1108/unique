import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </>
  );
}

export default App;





















useEffect(() => {
  console.log("Hello");
}, []);









useEffect(() => {
  console.log("Hello");
});












const nums = [1, 9, 6];

return (
  <ul>
    {nums.map(n => (
      <li key={n}>{n * 3}</li>
    ))}
  </ul>
);
