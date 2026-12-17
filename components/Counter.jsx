"use client"; // საჭიროა Next.js-ში, სხვაგან არაფერს აფუჭებს

/*
  1) დაწყებამდე:
     git checkout -b counter

  2) ჩასვით ეს ფაილი პროექტში და გამოიყენეთ /test-page-ზე

  3) შემდეგ:
     git add .
     git commit -m "Style counter, save to localStorage, block negative values"
     git push -u origin counter

  4) GitHub: Compare & pull request (base: main, compare: counter)
     -> Create pull request -> Merge pull request -> Confirm merge
*/

import { useState, useEffect } from "react";

const styles = `
  .counter {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 24px;
    padding: 24px;
  }
  .counter-btn {
    width: 56px;
    height: 56px;
    border: none;
    border-radius: 50%;
    background-color: #4f46e5;
    color: white;
    font-size: 28px;
    cursor: pointer;
    transition: transform 0.2s, background-color 0.2s;
  }
  .counter-btn:hover {
    background-color: #f59e0b;
    transform: scale(1.15);
  }
  .counter-value {
    min-width: 60px;
    text-align: center;
    font-size: 40px;
    font-weight: bold;
  }
`;

export default function Counter() {
  const [count, setCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // შენახული მნიშვნელობის წაკითხვა
  useEffect(() => {
    const saved = localStorage.getItem("count");
    if (saved !== null) {
      setCount(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  // ყოველ ცვლილებაზე შენახვა
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem("count", JSON.stringify(count));
  }, [count, isLoaded]);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count === 0) return; // უარყოფითზე არ ჩავა
    setCount(count - 1);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="counter">
        <button className="counter-btn" onClick={decrement}>−</button>
        <span className="counter-value">{count}</span>
        <button className="counter-btn" onClick={increment}>+</button>
      </div>
    </>
  );
}
