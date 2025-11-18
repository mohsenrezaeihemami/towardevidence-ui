import React, { useState } from 'react';
import Project from './Project';
import ProtocolUpload from './ProtocolUpload';
import RISUpload from './RISUpload';
import Screening from './Screening';

export default function App(){
  const [projectId,setProjectId]=useState(null);
  return (
    <div style={{padding:20}}>
      <h1>TowardEvidence UI</h1>
      {!projectId && <Project onCreated={setProjectId}/>}
      {projectId && <>
        <ProtocolUpload projectId={projectId}/>
        <RISUpload projectId={projectId}/>
        <Screening projectId={projectId}/>
      </>}
    </div>
  );
}