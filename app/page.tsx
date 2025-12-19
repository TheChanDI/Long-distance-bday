"use client";
import CuteCakeSvg from "./component/CuteCakeSvg";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen  justify-center items-center bg-zinc-50 font-sans dark:bg-black mt-20">
      <h1 className="font-bold text-7xl mb-25">Happy birthday bebo</h1>
      <CuteCakeSvg />
    </div>
  );
}
