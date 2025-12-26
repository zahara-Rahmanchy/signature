import React, { createRef, useRef } from 'react'

const Notes = ({notes = [],setNotes=()=>{}}) => {
    console.log("notes: ",notes)
    const noteRefs = useRef([])
    console.log("Refs: ",noteRefs)

    const handleDragStart = (e, id)=>{
        console.log
        const noteRef = noteRefs.current[id].current
        const r = noteRef.getBoundingClientRect()
        console.log("dimension: ",r)

    }

  return (
    <div>
      {
        notes.map((note)=>(
            <div style={{
                position:"absolute", 
                left: `${note?.position?.x ?? 0}px`,
                top: `${note?.position?.y ?? 0}px`,
                border: "2px solid black",
                width:"200px", 
                padding:"20px",
                userSelect:"none",
                cursor:"move"
            }}
             ref ={ 
                noteRefs?.current[note.id] ? 
                noteRefs?.current[note.id] 
                : createRef()
            }
             onMouseDown={(e)=>handleDragStart(e,note.id)}
             key={note.id}>{note?.text}</div>
        ))
      }
    </div>
  )
}

export default Notes
