import React from "react";
import '../styles/Button.css'
export default function Button({name}) {
  return (
    <>
      <button className="button">
        <span>{name}</span>
      </button>
    </>
  );
}
