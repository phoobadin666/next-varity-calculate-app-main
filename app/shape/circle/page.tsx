"use client";

import { useState } from "react";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Page() {
  const [radius, setRadius] = useState("");
  const [area, setArea] = useState<number | null>(null);

  const calculateCircleArea = () => {
    const r = parseFloat(radius);
    if (isNaN(r) || r <= 0) {
      alert("กรุณากรอกรัศมีที่ถูกต้อง");
      return;
    }
    const result = Math.PI * r * r;
    setArea(parseFloat(result.toFixed(2)));
  };

  return (
    <>
      <div className="w-1/2 mx-auto mt-20 mb-10 p-10 border rounded-2xl shadow-xl flex flex-col items-center">
        <h1 className="text-3xl font-bold text-green-600">คำนวณพื้นที่วงกลม</h1>

        <div className="w-full mt-6">
          <label className="block mb-2">รัศมี (เซนติเมตร)</label>
          <input
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            type="number"
            className="border p-2 rounded w-full"
            placeholder="เช่น 7"
          />
        </div>

        {area !== null && (
          <div className="mt-6 text-xl text-center">
            พื้นที่ของวงกลมคือ:{" "}
            <span className="font-bold">{area} ตารางเซนติเมตร</span>
          </div>
        )}

        <button
          onClick={calculateCircleArea}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-6 w-full"
        >
          คำนวณพื้นที่
        </button>

        <Link href="/shape" className="text-blue-500 mt-5 ">
          ย้อนกลับ
        </Link>
      </div>
      <Footer />
    </>
  );
}
