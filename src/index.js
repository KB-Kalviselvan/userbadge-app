import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';



const cardData = [
  {
    name: "Jonas Schmedtman",
    content: "Full-stack web developer and teacher at udemy. When not Coding or prearing acourse, I like to play board games, to cook (and eat), or to just enjoy the portuguese sun at the beach.", 
    photoName : "img/jons.jpeg",
   skills: ["HTML+CSS 💪🏻","Java Script 💪🏻", "Git and GitHub 👍🏻","Web Design 💪🏻","React 👍🏻","Svelte 👶🏻"]
  }
];

function Card({cardobj}) {
  console.log(cardobj);

  return (
    <div className= "card">
    <img src={cardobj.photoName} alt={cardobj.name}  />
    <div className= "data">
     <h2>{cardobj.name}</h2>
      <p>{cardobj.content}</p>
      <div className="skills">
       {cardobj.skills.map((skill) => (
         <span key={skill}>{skill}</span>

       ))}
      
       </div>
    </div>
    </div>
  );
}


function App() {
  return (
    <div>
      {cardData.map((person) => (
        <Card cardobj={person} key={person.name} />
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

