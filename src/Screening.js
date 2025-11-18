import React from 'react';

export default function Screening({projectId}){
  const run=async()=>{
    const res=await fetch("https://towardevidence-backend.onrender.com/screening/title_abstract?project_id="+projectId,{
      method:"POST"
    });
    if(res.ok){
      const data=await res.json();
      alert("Screening done: "+JSON.stringify(data));
    } else alert("Error screening");
  };
  return(<div>
    <h3>Run Screening</h3>
    <button onClick={run}>Run</button>
  </div>);
}