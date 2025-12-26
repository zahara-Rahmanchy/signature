import { useRef, useState } from "react";
import { Document, Page} from "react-pdf";
import FieldRenderer from "./FieldRenderer";
import { pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';


export default function PDFCanvas({ fields, setFields }) {
  const pdfRef = useRef();
  const [pdf,setPDF] = useState(null);
 const [pdfData,setPDFData] = useState(null);
  const [pages,setPages]= useState(null)

  const handleFileUpload = (e)=>{
    const file = e.target.files[0];
    console.log("fileL :",file)
    if(!file)
      return

    const reader = new FileReader()

    reader.onload =( e )=>{
      console.log("e: ",e)
      setPDFData(e.target.result)
    }
    reader.readAsDataURL(file)
    setPDF(file)
  }

  const documentSuccess = ({pages})=>{
    console.log("success",pages)
    setPages(pages)
  }
  const handleDrop = (e) => {
    // e.preventDefault();
    e.stopPropagation()
    const type = e.dataTransfer.getData("fieldType");

    const rect = pdfRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setFields((prev) => [
      ...prev,
      {
        id: Date.now(),
        type,
        x,
        y,
        value: "",
      },
    ]);
  };

  const handleSavePDF = async(e)=>{
    e.preventDefault()

    const refered_container = pdfRef.current.getBoundingClientRect()

    const sendFieldData = fields.map((field)=>({
      id:field.id,
      type: field.type,
      value: field.value,
      xpercent : field.x/ refered_container.width,
      ypercent : field.y/refered_container.height,
      fieldWidth: (field.width || 150 )/refered_container.width,
      fieldHeight: (field.height || 30 )/refered_container.height
    
    }
    ))

    const result = await fetch("http://localhost:3000/sign-pdf",{
      method:"POST",
      headers:{"Content-Type": "application/json"},
      body:JSON.stringify({
        pdf: pdfData,
        fields:sendFieldData
      })
    })
    const blob = await result.blob(); 
      const url = URL.createObjectURL(blob);

     
      window.open(url, "_blank");
   
  }

  return (
    <>
    <div
      ref={pdfRef}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      style={{
        position: "relative",
        width: "794px",  
        height: "1123px",
        border: "1px solid gray",
      }}
    >
      {/* <Document file="/Zahara-Web-Developer.pdf" onLoadSuccess={documentSuccess} pageNumber={pages}>
        <Page pageNumber={1} width={794} />
      </Document> */}
     
       {
        pdfData === null?
        <input
       type="file"
       accept=".pdf"
       onChange={handleFileUpload}
      
      />:
      <Document file={pdfData} onLoadSuccess={documentSuccess} renderAnnotationLayer={true} renderTextLayer={false}>
        <Page pageNumber={1} width={794} />
      </Document>

      }

      {fields.map((field) => (
        <FieldRenderer key={field.id} field={field} setFields={setFields} />
      ))}
    
    </div>
    <button onClick={handleSavePDF} style={{width:"200px", height:"50px", background:"blue",color:"White"}} >Save PDF</button>
    
    
    </>
  );
}
