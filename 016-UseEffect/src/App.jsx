import React, { useEffect, useState } from 'react';


// Practical example: Document title
// Suppose you want the browser tab title to change whenever the count changes.


const App = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
};

export default App;