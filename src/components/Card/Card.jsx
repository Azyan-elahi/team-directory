// src/components/Card/Card.jsx
import { cloneElement } from "react";
import "./Card.css";

function Card({ title, children, onFollow }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {cloneElement(children, { onFollow })}
    </div>
  );
}

export default Card;