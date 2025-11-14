"use client";
import { useRef, useEffect, useState } from "react";


function handleClick() {
    fetch("/api/plant", {           
        method: "POST",     
        headers: {
            "Content-Type": "application/json",
        },                  
        body: JSON.stringify({ message: "plant a flower" }),
    })                 
    .then((res) => res.json())
}



export default function DrawingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#22c55e");

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const plantFlower = () => {
    
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.lineCap = "round";
    ctx.lineWidth = 4;

    const getPos = (e: MouseEvent | TouchEvent): { x: number; y: number } => {
      const rect = canvas.getBoundingClientRect();

      if (e instanceof MouseEvent) {
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      } else if (e instanceof TouchEvent && e.touches[0]) {
        const touch = e.touches[0];
        return {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
        };
      }
      return { x: 0, y: 0 };
    };

    const start = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      setDrawing(true);
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    };

    const stop = () => {
      setDrawing(false);
      ctx.beginPath();
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      if (!drawing) return;

      const pos = getPos(e);
      ctx.strokeStyle = color;
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mouseup", stop);
    canvas.addEventListener("mousemove", draw);

    canvas.addEventListener("touchstart", start);
    canvas.addEventListener("touchend", stop);
    canvas.addEventListener("touchmove", draw);

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mouseup", stop);
      canvas.removeEventListener("mousemove", draw);

      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchend", stop);
      canvas.removeEventListener("touchmove", draw);
    };
  }, [drawing, color]);

  const colors = ["#22c55e", "#3b82f6", "#facc15", "#ec4899", "#000000", "#ffffff"];

  return (
    <div className="flex flex-col items-center space-y-4">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="border-2 border-gray-300 rounded-md touch-none"
      />
      <div className="flex space-x-3">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-8 h-8 rounded-full ${
              color === c ? "ring-2 ring-black" : ""
            }`}
            style={{ backgroundColor: c, border: c === "#ffffff" ? "1px solid #ccc" : "none" }}
          ></button>
        ))}
      </div>
      <div className="flex space-x-4 mt-3">
        <button
          onClick={clearCanvas}
          className="px-6 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
        >
          Reset
        </button>
      </div>

      <button onClick={handleClick}>Plant</button>
    </div>
  );
}
