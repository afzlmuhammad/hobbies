
import React, { useState } from 'react';
import './App.css';

function App() {

  const name = "Alex";
  const age = 20;
  const isStudent = true;

  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  const headingColor = "lightblue";

  const [message, setMessage] = useState(
    "Click the button to see my enthusiasm!"
  );

  function showEnthusiasm() {
    setMessage("Hello from React! I love my hobbies!");

    document.getElementById("heading").style.backgroundColor = headingColor;
  }

  return (
    <div className="container mt-4">

      <h1 id="heading" className="text-center p-3">
        Personal Information and Hobbies
      </h1>

      {/* Personal Information Card */}
      <div className="card mt-3">
        <div className="card-header">
          Personal Information
        </div>

        <div className="card-body">
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Is Student: {String(isStudent)}</p>
        </div>
      </div>

      {/* Hobbies using for loop */}
      <h3 className="mt-4">Hobbies using For Loop</h3>

      <ul>
        {
          (() => {
            let hobbyList = [];

            for (let i = 0; i < favoriteHobbies.length; i++) {
              hobbyList.push(
                <li key={i}>{favoriteHobbies[i]}</li>
              );
            }

            return hobbyList;
          })()
        }
      </ul>

      {/* Hobbies using map() */}
      <h3>Hobbies using Map()</h3>

      <ul>
        {favoriteHobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      {/* Interactive Button */}
      <button
        className="btn btn-primary mt-3"
        onClick={showEnthusiasm}
      >
        Show Enthusiasm
      </button>

      <p className="mt-3" id="message">
        {message}
      </p>

    </div>
  );
}

export default App;
