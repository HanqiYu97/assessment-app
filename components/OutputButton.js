// components/OutputButton.js
'use client';
import { useState } from 'react';

function OutputButton({ tabs }) {
  const [output, setOutput] = useState('');

  const generateHTML = () => {
    let html = `<html><head><title>Generated</title></head><body>`;
    tabs.forEach(tab => {
      html += `<div style="border:1px solid #000;padding:10px;margin:5px;">${tab.title}: ${tab.content}</div>`;
    });
    html += `</body></html>`;
    setOutput(html);
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <button onClick={generateHTML}>Generate HTML</button>
      <textarea 
        value={output} 
        readOnly 
        rows={10} 
        cols={50} 
        style={{ display: 'block', marginTop: '10px' }}
      ></textarea>
    </div>
  );
}

// 确保这是最后一行，且没有其他导出
export default OutputButton;