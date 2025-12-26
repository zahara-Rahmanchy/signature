import { useRef } from "react";

export default function Toolbox() {
  const items = ["text", "signature", "image", "radio"];

  const handleDragStart = (e, type) => {
    e.dataTransfer.setData("fieldType", type);
  };


  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((item) => (
        <div
          key={item}
          draggable
          onDragStart={(e) => handleDragStart(e, item)}
          style={{
            padding: 10,
            width: 140,
            border: "1px solid black",
            borderRadius: 6,
            textAlign: "center",
            cursor: "grab",
            background: "#f5f5f5",
          }}
        >
          {item.toUpperCase()}

      
        </div>
      ))}
    </div>
  );
}
