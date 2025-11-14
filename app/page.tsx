import Image from "next/image";
import Header from "./components/Header";
import Island from "./components/Island";
import Canvas from "./components/Canvas";
import DrawingCanvas from "./components/Canvas";

export default function Home() {
  return (
    <div className="grid min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Header></Header>
      <Island></Island>
      <DrawingCanvas></DrawingCanvas>
    </div>
  );
}
