"use client";

import { useState } from "react";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Page() {
  const [base, setBase] = useState("");
  const [height, setHeight] = useState("");
  const [area, setArea] = useState<number | null>(null);

  const calculateTriangleArea = () => {
    const b = parseFloat(base);
    const h = parseFloat(height);
    if (isNaN(b) || isNaN(h) || b <= 0 || h <= 0) {
      alert("กรุณากรอกค่าฐานและความสูงให้ถูกต้อง");
      return;
    }
    const result = 0.5 * b * h;
    setArea(parseFloat(result.toFixed(2)));
  };

  return (
    <>
      <div className="w-1/2 mx-auto mt-20 mb-10 p-10 border rounded-2xl shadow-xl flex flex-col items-center">
        <h1 className="text-3xl font-bold text-green-600">
          คำนวณพื้นที่สามเหลี่ยม
        </h1>

        <div className="w-full mt-6">
          <label className="block mb-2">ฐาน (เซนติเมตร)</label>
          <input
            value={base}
            onChange={(e) => setBase(e.target.value)}
            type="number"
            className="border p-2 rounded w-full"
            placeholder="เช่น 10"
          />

          <label className="block mt-4 mb-2">ความสูง (เซนติเมตร)</label>
          <input
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            type="number"
            className="border p-2 rounded w-full"
            placeholder="เช่น 5"
          />
        </div>

        {area !== null && (
          <div className="mt-6 text-xl text-center">
            พื้นที่ของสามเหลี่ยมคือ:{" "}
            <span className="font-bold">{area} ตารางเซนติเมตร</span>
          </div>
        )}

        <button
          onClick={calculateTriangleArea}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-6 w-full"
        >
          คำนวณพื้นที่
        </button>

        <Link href="/shape" className="text-blue-500 mt-5">
          ย้อนกลับ
        </Link>
      </div>
      <Footer />
    </>
  );
}
