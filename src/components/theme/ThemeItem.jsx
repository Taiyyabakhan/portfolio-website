import React from "react";

const ThemeItem = ({ hue, color, changeColor }) => {
  return (
    <span
      onClick={() => changeColor(hue)}
      style={{
        backgroundColor: color,
        width: "30px",
        height: "30px",
        borderRadius: "50%",
        display: "inline-block",
        margin: "5px",
        cursor: "pointer",
        border: "2px solid #fff",
        boxShadow: "0 0 4px rgba(0,0,0,0.2)"
      }}
    ></span>
  );
};

export default ThemeItem;
