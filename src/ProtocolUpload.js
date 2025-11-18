import React,{useState} from 'react';

export default function ProtocolUpload({projectId}){
  const [file,setFile]=useState(null);
  const upload=async()=>{
    const form=new FormData();
    form.append("project_id",projectId);
    form.append("file",file);
    const res=await fetch("https://towardevidence-backend.onrender.com/files/protocol/upload",{
      method:"POST",
      body:form
    });
    if(res.ok) alert("Protocol uploaded");
    else alert("Error uploading");
  };
  return(<div>
    <h3>Upload Protocol</h3>
    <input type="file" onChange={e=>setFile(e.target.files[0])}/>
    <button onClick={upload}>Upload</button>
  </div>);
}