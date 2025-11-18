import React,{useState} from 'react';

export default function RISUpload({projectId}){
  const [file,setFile]=useState(null);
  const upload=async()=>{
    const form=new FormData();
    form.append("project_id",projectId);
    form.append("file",file);
    const res=await fetch("https://towardevidence-backend.onrender.com/files/ris/upload",{
      method:"POST",
      body:form
    });
    if(res.ok) alert("RIS uploaded");
    else alert("Error");
  };
  return(<div>
    <h3>Upload RIS</h3>
    <input type="file" onChange={e=>setFile(e.target.files[0])}/>
    <button onClick={upload}>Upload</button>
  </div>);
}