import React from 'react';

export default function About() {
  const studentName = 'Your Name';
  const studentNumber = '12345678';

  return (
    <div style={{ padding: '20px' }}>
      <h1>About</h1>
      <p>Name: {studentName}</p>
      <p>Student Number: {studentNumber}</p>
      <video controls width="400">
        <source src="/video.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
