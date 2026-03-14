import React, { useState } from "react";

const Content = () => {
  const [loading, setloading] = useState(false);
  const [img, setimg] = useState("");
  const [Qrdata, setQrdata] = useState("");
  const [QrSize, setQrSize] = useState("");
  

  async function handleGenerate() {
    try {
      setloading(true);
      const url =
        `https://api.qrserver.com/v1/create-qr-code/?size=${QrSize}x${QrSize}&data=${encodeURIComponent(Qrdata)}`;
      setimg(url)
    } catch (e) {
      console.log("Generating error :", e);
    }
    finally{
      setloading(false)
    }
  }
  const handleDowload = () => {
    fetch(img).then((Response)=> Response.blob()).then((blob) => {
      const link =document.createElement("a");
      link.href= URL.createObjectURL(blob);
      link.download = "QR code.png"
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    })
  };

  return (
    <div className="bg-gray-100 w-full h-screen flex justify-center items-center">
      <div className="bg-gray-100 lg:w-2/5 lg:h-fit ">
        <h3 className="text-2xl text-blue-600 font-bold text-center mt-5">
          QR Code Generator
        </h3>
        {loading && <p className="text-center my-2 text-black/70">Wait loading.....</p>}
        {img && <img src={img} className="mx-auto my-5" alt="" />}
        <div className="flex flex-col my-5 mx-10">
          <label htmlFor="web-url" className="text-blue-600 text-sm">
            Data for QR code
          </label>
          <input
            type="text"
            id="web-size"
            className="placeholder:text-blue-600/50 border border-blue-600 px-5 py-2 rounded mb-3 outline-blue-600" 
            placeholder="Enter Your URL" value={Qrdata} onChange={ (e)=> setQrdata(e.target.value) }
          />
          <label htmlFor="web-url" className="text-blue-600 text-sm">
            Image size (e.g:150)
          </label>
          <input
            type="number"
            id="web-size"
            className="placeholder:text-blue-600/50 border border-blue-600 px-5 py-2 rounded outline-blue-600"
            placeholder="Enter Your QR Size" value={QrSize} onChange={ (e)=> setQrSize(e.target.value)}
          />
        </div>
        <div className="space-x-2 mx-10 flex">
          <button
            className="px-5 py-2 bg-blue-600 rounded text-white cursor-pointer hover:bg-blue-700 duration-300"
            onClick={handleGenerate} disabled={loading}
          >
            Generate QR Code
          </button>
          <button
            className="px-5 py-2 bg-green-600 rounded text-white cursor-pointer hover:bg-green-700 duration-300"
            onClick={handleDowload}
          >
            Download QR Code
          </button>
        </div>
        <p className="text-center mt-5 text-black/50">
          Desined By{" "}
          <a
            href="https://www.linkedin.com/in/paramasivan-a-0736332bb/"
            target="_blank"
            className="text-blue-600 focus:text-purple-600 pb-5"
          >
            Paramasivan
          </a>
        </p>
      </div>
    </div>
  );
};

export default Content;
