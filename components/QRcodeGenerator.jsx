import { useState } from 'react';
import './QRcode.css';



export const QRcodeGenerator = () => {

    const [img,setImg]=useState("");
    const [Loading,setLoading]=useState(false);
    const [qrData,setQr]=useState("");
    const [qrSize,setQRsize]=useState("");

async function generateQR(){
    setLoading(true);
    try{
        const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
        setImg(url);

    }
    catch(error){
        console.error("Error Occured While QR Generatin",error)
    }
    finally{
        setLoading(false);
    }
}
function downloadQr(){
    fetch(img)
    .then((response)=>response.blob())
    .then((blob)=>{
        const link =document.createElement("a");
        link.href=URL.createObjectURL(blob);
        link.download="qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    })

}

  return (
    <>
    <div className="app-container">
        <h1>QR CODE GENERATOR</h1>
        {Loading && <p>Loading Please wait ...</p>}
      {img && <img src={img}  />}
    <div>
            <label htmlFor="dataInput" className="input-label">
                Data for QR code : 
            </label>

            <input type="text" value={qrData} id="dataInput" placeholder="Enter data for QR code" 
            onChange={(e)=>setQr(e.target.value)}/>

            <label htmlFor="sizeInput" className="input-label"> Image size(e.g.,150)</label>

            <input type="text" value={qrSize} id="sizeInput" placeholder="Enter image Size"
            onChange={(e)=>setQRsize(e.target.value)}/>


            <button className="generate-button" onClick={()=>generateQR()} >Generate QR code</button>
            <button className="download-button" onClick={()=>downloadQr()}>DownLoad QR code</button>
            
    </div></div>
  
    
    </>
  )
}
