"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-10">
      <div className="">Hello and welcome to my 3D animation page</div>

      <Link href={"/dancing-character"}>Dancing character</Link>
    </div>
  );
}
