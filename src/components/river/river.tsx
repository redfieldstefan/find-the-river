import React, { useMemo } from "react";
import Canvas from "../canvas/canvas";

const River = () => {
  const height = window.innerHeight / 2;
  const width = window.innerWidth;

  const drawRiver = (context: CanvasRenderingContext2D) => {
    let riverHeight = height / 2;
    let xoffset = 0;
    let yoffset = 0;
    let riverWidth = width / 10;

    const totalLines = Math.floor(riverHeight);

    for (let lineIndex = 0; lineIndex < totalLines; lineIndex++) {
      const imageData = context.createImageData(riverHeight, width);
      const data = imageData.data;

      for (var i = 0; i < riverWidth; i++) {
        data[i] = Math.floor(Math.random() * 256);     // R
        data[i + 1] = Math.floor(Math.random() * 256); // G
        data[i + 2] = Math.floor(Math.random() * 256); // B
        data[i + 3] = 255;

        context.putImageData(imageData, xoffset, yoffset);
      }

      xoffset = xoffset + 2;
      yoffset = yoffset + 1;
      riverWidth = riverWidth + 10;
    };


    // for (let lineIndex = 0; lineIndex < 100; lineIndex++) {
    //   const imageData = context.createImageData(riverMouth, riverWidth);
    //   const data = imageData.data;
    //   const yPos = lineIndex * yoffset;
    //   const xPos = lineIndex * xoffset;

    //   for (var i = 0; i < data.length; i++) {
    //     data[i] = Math.floor(Math.random() * 256);     // R
    //     data[i + 1] = Math.floor(Math.random() * 256); // G
    //     data[i + 2] = Math.floor(Math.random() * 256); // B
    //     data[i + 3] = 255;
    //   }

    //   xoffset = xoffset + 10;
    //   yoffset = yoffset + 10;
    //   if (yPos + riverWidth <= width) {
    //     context.putImageData(imageData, yPos, xPos);
    //   }
    // }
  }

  return (
    <Canvas height={height} width={width} drawFunc={drawRiver} />
  );
};

export default River;