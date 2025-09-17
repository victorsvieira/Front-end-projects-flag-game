import React, { useState, useEffect } from "react";

function ApiTeste() {
  const endPoint = "https://jsonplaceholder.typicode.com/posts";

  const [flags, setFlags] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(endPoint);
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

    fetchData();
  }, []);

  return (
    <div>
      <dl>
        {!loading &&
          flags.map((flag) => (
            <React.Fragment key={flag.id}>
              <dt>{flag.title}</dt>
              <dd>{flag.body}</dd>
            </React.Fragment>
          ))}
      </dl>
    </div>
  );
}

export default ApiTeste;
