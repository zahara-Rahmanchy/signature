import { SignatureMaker } from "@docuseal/signature-maker-react";
import { useRef, useState } from "react";

export default function FieldRenderer({ field, setFields }) {
const [signatureBase64, setSignatureBase64] = useState(null);

  const handleDrag = (e) => {
    if (field.mode === "edit") return;


    e.stopPropagation();
    e.preventDefault()
    console.log("event: ",e)
    const startingX = e.clientX;
    const startingY = e.clientY;

    const originalX = field.x
    const originalY = field.y

    const pdf_container_box = e.currentTarget.parentElement.getBoundingClientRect()


    const onMouseMove = (en)=>{
      const newx=  en.clientX - startingX
      const newy =  en.clientY - startingY

       const new_valueX = Math.max(0, Math.min((originalX + newx),  pdf_container_box.width-150));
       const new_valueY = Math.max(0, Math.min((originalY +newy),pdf_container_box.height-30));

       setFields( prev=>
        prev.map(fie=> fie.id === field.id ? {...fie, x:new_valueX, y:new_valueY}: fie)
       )

      
    }

    const onMouseUp = ()=>{
        // document.removeEventListener('mousemove',onMouseMove)
        // document.removeEventListener('mouseup', onMouseUp)
         window.removeEventListener('mousemove',onMouseMove)
         window.removeEventListener('mouseup', onMouseUp)
       }

        
      //  document.addEventListener('mousemove',onMouseMove)
      //  document.addEventListener('mouseup', onMouseUp)

       window.addEventListener('mousemove',onMouseMove)
       window.addEventListener('mouseup', onMouseUp)
    
  };


  const update = (value) => {
    setFields(prev =>
      prev.map(f => (f.id === field.id ? { ...f, value } : f))
    );
  };

  const toggleMode = () => {
    setFields((prev) =>
      prev.map((f) =>
        f.id === field.id
          ? { ...f, mode: f.mode === "edit" ? "drag" : "edit" }
          : f
      )
    );
  };
  

  const handleSignatureChange = (event) => {
    console.log(event)
    if(!event.base64) return
    setSignatureBase64(event.base64);
    console.log("sig: ",signatureBase64)
     setFields(prev =>
      prev.map(f => (f.id === field.id ? { ...f, value: `data:image/png;base64,${signatureBase64}` } : f))
    );
  }
  return (
    <div
      onMouseDown={handleDrag}
      style={{
        cursor: "move",
        position: "absolute",
        pointerEvents:"all",
        zIndex:10,
        left: field.x,
        top: field.y,
        width: "fitContent",
        minHeight: 30,
        border: "1px dashed #333",
        background: "white",
        padding: 4,
      }}
    >

      {field.type === "text" && (
        <input
         
          type="text"
          style={{ width: "100%", border: "none" ,height:"100%",zIndex:11,}}
          value={field.value}
          onChange={(e) => update(e.target.value)}
        />
      )}

      {field.type === "radio" && (
        <>
          <label>
            <input
              type="radio"
              name={`r-${field.id}`}
              onChange={() => update("Option 1")}
            />
            Option 1
          </label>
          
        </>
      )}

      {field.type === "image" && (
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            update(URL.createObjectURL(e.target.files[0]))
          }
        />
      )}

      {field.type === "signature" && (
         <SignatureMaker
         style={{width:"90%"}}
          withSubmit={false}
          onChange={handleSignatureChange}
        />
        // <input type="textarea"/>
      )}
       <button
        onClick={toggleMode}
        style={{
          marginTop: 2,
          fontSize: 10,
          padding: "2px 4px",
          cursor: "pointer",
        }}
      >
        {field.mode === "edit" ? "Drag Mode" : "Edit Mode"}
      </button>
    </div>
  );
}
