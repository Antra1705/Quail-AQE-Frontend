import React from 'react';
import shinyBlob from '../assets/shinyblob.png';
import leftBlob from '../assets/leftblob.png';

export default function GlowBackground() {
  return (
    <>
      <img src={shinyBlob} alt="" className="blob-right" />
      <img src={leftBlob} alt="" className="blob-left" />
    </>
  );
}
