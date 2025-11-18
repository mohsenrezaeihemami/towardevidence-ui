import React,{useState} from 'react';

export default function Project({onCreated}){
  const [name,setName]=useState("");
  const [desc,setDesc]=useState("");

  const create=async()=>{
    const res=await fetch("https://towardevidence-backend.onrender.com/projects/",{
      method:"POST",
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({name,description:desc})
    });
    const data=await res.json();
    if(data.id) onCreated(data.id);
    else alert("Error creating project");
  };

  return(<div>
    <h2>Create Project</h2>
    <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>
    <input placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)}/>
    <button onClick={create}>Create</button>
  </div>);
}