import React, { useState, useEffect } from "react";

function ApiTestFlags() {
  const url = "https://flagcdn.com/pt/codes.json";
  const [flags, setFlags] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fecthData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setFlags(result);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fecthData();
  }, []);

  return (
    <div>
      <ul>
        {!loading &&
          Object.entries(flags).map(([code, name]) => (
            <li key={code}>
              {code} - {name}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default ApiTestFlags;
