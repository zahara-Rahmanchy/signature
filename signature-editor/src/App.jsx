// import React, { useRef, useState, useEffect } from "react";
// import { Document, Page } from "react-pdf";

// // Simple Signature Canvas component
// const SignaturePad = ({ width, height, value, onChange }) => {
//   const canvasRef = useRef(null);
//   const drawing = useRef(false);

//   const startDrawing = (e) => { drawing.current = true; draw(e); };
//   const stopDrawing = () => { drawing.current = false; };
//   const draw = (e) => {
//     if (!drawing.current) return;
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     ctx.lineWidth = 2;
//     ctx.lineCap = "round";
//     const rect = canvas.getBoundingClientRect();
//     ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
//     ctx.stroke();
//     ctx.beginPath();
//     ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
//     if (onChange) onChange(canvas.toDataURL());
//   };

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     canvas.width = width;
//     canvas.height = height;
//     const ctx = canvas.getContext("2d");
//     ctx.clearRect(0, 0, width, height);
//     if (value) {
//       const img = new Image();
//       img.src = value;
//       img.onload = () => ctx.drawImage(img, 0, 0, width, height);
//     }
//   }, [width, height, value]);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{ width: "100%", height: "100%", background: "#fff" }}
//       onMouseDown={startDrawing}
//       onMouseUp={stopDrawing}
//       onMouseOut={stopDrawing}
//       onMouseMove={draw}
//       onTouchStart={startDrawing}
//       onTouchEnd={stopDrawing}
//       onTouchMove={(e) => draw(e.touches[0])}
//     />
//   );
// };

// const PDFDragDropInteractive = () => {
//   const pdfRef = useRef(null);
//   const [fields, setFields] = useState([]);

//   // Drag start from toolbox
//   const handleDragStart = (e, type) => {
//     e.dataTransfer.setData("fieldType", type);
//   };

//   // Drop on PDF
//   const handleDrop = (e) => {
//     e.preventDefault();
//     const type = e.dataTransfer.getData("fieldType");
//     const pdfRect = pdfRef.current.getBoundingClientRect();
//     const xPercent = (e.clientX - pdfRect.left) / pdfRect.width;
//     const yPercent = (e.clientY - pdfRect.top) / pdfRect.height;

//     setFields((prev) => [
//       ...prev,
//       {
//         id: Date.now(),
//         type,
//         x: xPercent,
//         y: yPercent,
//         width: 0.2,
//         height: 0.07,
//         value: "",
//       },
//     ]);
//   };

//   const handleDragOver = (e) => e.preventDefault();

//   // Update field value
//   const handleChange = (id, value) => {
//     setFields((prev) =>
//       prev.map((f) => (f.id === id ? { ...f, value } : f))
//     );
//   };

//   return (
//     <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
//       {/* Toolbox */}
//       <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
//         {["text", "signature", "image", "date", "radio"].map((type) => (
//           <div
//             key={type}
//             draggable
//             onDragStart={(e) => handleDragStart(e, type)}
//             style={{
//               padding: "8px 12px",
//               border: "1px solid #333",
//               borderRadius: "4px",
//               cursor: "grab",
//               backgroundColor: "#f0f0f0",
//               textAlign: "center",
//             }}
//           >
//             {type.charAt(0).toUpperCase() + type.slice(1)}
//           </div>
//         ))}
//       </div>

//       {/* PDF Container */}
//       <div
//         ref={pdfRef}
//         onDrop={handleDrop}
//         onDragOver={handleDragOver}
//         style={{
//           position: "relative",
//           width: "600px",
//           height: "800px",
//           border: "1px solid gray",
//         }}
//       >
//         <Document file="/sample.pdf">
//           <Page pageNumber={1} width={600} />
//         </Document>

//         {/* Render fields */}
//         {fields.map((f) => (
//           <div
//             key={f.id}
//             style={{
//               position: "absolute",
//               left: `${f.x * 100}%`,
//               top: `${f.y * 100}%`,
//               width: `${f.width * 100}%`,
//               height: `${f.height * 100}%`,
//               border: "2px dashed blue",
//               backgroundColor: "rgba(0,0,255,0.1)",
//               display: "flex",
//               justifyContent: "center",
//               alignItems: "center",
//               fontSize: "12px",
//               overflow: "hidden",
//             }}
//           >
//             {f.type === "text" && (
//               <input
//                 type="text"
//                 style={{ width: "100%", height: "100%", border: "none" }}
//                 value={f.value}
//                 onChange={(e) => handleChange(f.id, e.target.value)}
//               />
//             )}
//             {f.type === "date" && (
//               <input
//                 type="date"
//                 style={{ width: "100%", height: "100%", border: "none" }}
//                 value={f.value}
//                 onChange={(e) => handleChange(f.id, e.target.value)}
//               />
//             )}
//             {f.type === "radio" && (
//               <div>
//                 <label>
//                   <input
//                     type="radio"
//                     name={`radio-${f.id}`}
//                     value="Option 1"
//                     onChange={() => handleChange(f.id, "Option 1")}
//                   />{" "}
//                   1
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     name={`radio-${f.id}`}
//                     value="Option 2"
//                     onChange={() => handleChange(f.id, "Option 2")}
//                   />{" "}
//                   2
//                 </label>
//               </div>
//             )}
//             {f.type === "image" && (
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={(e) =>
//                   handleChange(f.id, URL.createObjectURL(e.target.files[0]))
//                 }
//               />
//             )}
//             {f.type === "signature" && (
//               <SignaturePad
//                 width={f.width * 600}
//                 height={f.height * 800}
//                 value={f.value}
//                 onChange={(val) => handleChange(f.id, val)}
//               />
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PDFDragDropInteractive;

// import React, { useEffect, useRef, useState } from 'react'
// import Notes from './components/Notes';

// const App = () => {
//    const [notes, setNotes] = useState([
//     {
//       id: 1,
//       text: "Link in bio for my Frontend Interview Prep Course",
//     },
//     {
//       id: 2,
//       text: "Like this Video and Subscribe to Roadside Coder",
//     },
//   ]);


//    useEffect(() => {
//     // localstorage logic
//     const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];

//     const updatedNotes = notes.map((note) => {
//       const savedNote = savedNotes.find((n) => n.id === note.id);
//       if (savedNote) {
//         return {...note, position: savedNote.position};
//       } else {
//         const position = determineNewPosition();
//         return {...note, position};
//       }
//     });

//     setNotes(updatedNotes);
//     localStorage.setItem("notes", JSON.stringify(updatedNotes));
//   }, [notes.length]);

//     // ref
    

//     const determineNewPosition = () => {
//     const maxX = window.innerWidth - 250;
//     const maxY = window.innerHeight - 250;

//     return {
//       x: Math.floor(Math.random() * maxX),
//       y: Math.floor(Math.random() * maxY),
//     };
//   };
//   return (
//     <div>
//        <Notes notes={notes} setNotes={setNotes} />
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'
import Toolbox from './components/ToolBox';
import PDFCanvas from './components/pdfCanvas';

const App = () => {
  const [fields, setFields] = useState([]);

  return (
    <>
     <h1 style={{textAlign:"center"}}>PDF Signature</h1>
      <div style={{ backgroudColor: "blue",display: "flex", gap: 20, padding: 20,
        width:"100%",
        justifyContent:"center",}}>
        
        <Toolbox />
        <PDFCanvas fields={fields} setFields={setFields} />
    </div>
    </>
      
  
  )
}

export default App

