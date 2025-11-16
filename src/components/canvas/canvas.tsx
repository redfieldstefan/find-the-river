import { useEffect, useRef } from "react";

const Canvas = ({ height, width, drawFunc }: { height: number, width: number, drawFunc: (context: CanvasRenderingContext2D) => any }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {

      const canvas = canvasRef.current as HTMLCanvasElement;
      const context = canvas.getContext('2d');

      if (!context) {
        return;
      }

      // Drawing code goes here
      drawFunc(context);
      // context.fillStyle = 'lightblue';
      // context.fillRect(0, 0, canvas.width, canvas.height);
      // context.strokeStyle = 'red';
      // context.lineWidth = 5;
      // context.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    }
  }, []);

  return <canvas ref={canvasRef} width={width} height={height} />;
};

export default Canvas;