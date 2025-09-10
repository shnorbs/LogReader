import React from "react";

const BackgroundSection = () => {
  return (
    <div
      style={{
        backgroundImage: `url(/bg.jpeg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        width: "100%",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1 style={{ color: "white" }}>Hello React</h1>
    </div>
  );
};

export default BackgroundSection;
