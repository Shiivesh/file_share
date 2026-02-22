import React, { useState } from 'react';
import AlertMsg from './AlertMsg';
import { Upload } from 'lucide-react';
import FilePreview from './FilePreview';
import ProgessBar from './ProgessBar';

function UploadForm({uploadBtnClick,progess}) {
  const [file, setFile] = useState();
  const [errorMsg,setErrorMsg]=useState();

  const onFileSelect = (file) => {
    console.log(file);
    if (file && file.size > 2000000) {
      console.log("Size is greater than 2MB");
      setErrorMsg('Maximum File Upload Size is 2MB')
      return;
    }
    setErrorMsg(null);
    setFile(file);
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-center w-full">
        <label
          htmlFor="dropzone-file"
          className="flex flex-col items-center justify-center w-full h-64 border-2 border-blue-400 border-dashed rounded-xl cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-12 h-12 mb-4 text-blue-500"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 16"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
              />
            </svg>
            <p className="mb-2 text-lg md:text-2xl text-gray-500">
              <span className="font-semibold">Click to upload</span> or{' '}
              <span className="text-blue-600 font-semibold">drag</span> and{' '}
              <span className="text-blue-600 font-semibold">drop</span>
            </p>
            <p className="text-sm text-gray-400">
              SVG, PNG, JPG or GIF (Max Size: 2MB)
            </p>
          </div>
          <input
            id="dropzone-file"
            type="file"
            className="hidden"
            onChange={(e) => onFileSelect(e.target.files[0])}
          />
        </label>
      </div>
      {errorMsg?<AlertMsg msg={errorMsg} />:null}
      {file?<FilePreview file={file} removeFile={()=>setFile(null)}/>:null}
      
      {progess>0?<ProgessBar progess={progess}/>:<button
        disabled={!file}
        className="p-3 bg-blue-600 text-white w-[30%] rounded-full mt-5 disabled:bg-gray-400 transition cursor-pointer hover:bg-blue-400"
      onClick={()=>uploadBtnClick(file)}>
        Upload
      </button>}
    </div>
  );
}

export default UploadForm;
