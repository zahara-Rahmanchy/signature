const express = require('express')
const {PDFDocument, rgb, encodeToBase64} = require("pdf-lib")
const fs = require('fs').promises
const multer = require('multer')
const path = require('path')
const { error } = require('console')
const cors = require('cors')


const app = express()
const port = 3000;
app.use(cors({
    origin:"*"
}))

app.use(express.json({limit:"50mb"}))

app.use(express.urlencoded({extended:true,limit:"50mb"}))



const upload = multer({dest:"upload/"})


app.post("/sign-pdf", async(req,res)=>{
    try{
        const {pdf,fields} = req.body
        console.log("reb: ",req.body)
         const base64pdf = pdf.split(",")[1] || pdf
        const pdfBytes = Buffer.from(base64pdf, 'base64')

        const pdfloaded = await PDFDocument.load(pdfBytes);
        const page = pdfloaded.getPages()[0];

        const {width:pdf_width, height:pdf_height} = page.getSize();

         for(const f of fields){
            const x = f.xpercent*pdf_width;
            const y = pdf_height - (f.ypercent * pdf_height) - (f.fieldHeight * pdf_height)
            const wi = f.fieldWidth * pdf_width
            const he = f.fieldHeight * pdf_height

            if(f.type === "text"){
                page.drawText(f.value,{
                    x,
                    y,
                    size:12,
                    color:rgb(0,0,0),
                    maxWidth:wi,
                    
                })
            }
              if(f.type === 'signature' || f.type === "image"){
        if(f.value){
            const image = f.value.split(",")[1] || f.value
            const bytes_img = Buffer.from(image, "base64")
            const extension = f.value.includes("png")?"png":"jpeg"

          
                 let img;
                if(extension === "png")
                    img = await pdfloaded.embedPng(bytes_img)
                else {
                    img = await pdfloaded.embedJpg(bytes_img)
                }

                page.drawImage(img,{
                    x, y, width:wi, height: he
                })
        
        }
       }
        

     
       
    }

    const signedPDF = await pdfloaded.save()
       const filename = `${Date.now()}_signed.pdf`
       await fs.writeFile(filename, signedPDF)
     

    res.set({
        'Content-Type':"Application/json",
        'Content-Disposition': `inline; filename="${Date.now()}_signed.pdf"`
    })


}
    catch(err){
        res.status(500).json({error:err})
        console.log("error:",err)
    }
})

app.get("/", (req,res) => res.json("WElcome to backend of signature"))
app.listen(port,()=>console.log("Listening on: ",port,`http://localhost:${port}`))