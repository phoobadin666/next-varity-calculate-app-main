"use client";

import { useState } from "react";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Page() {
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [area, setArea] = useState<number | null>(null);

  const calculateRectangleArea = () => {
    const w = parseFloat(width);
    const l = parseFloat(length);
    if (isNaN(w) || isNaN(l) || w <= 0 || l <= 0) {
      alert("กรุณากรอกค่ากว้างและยาวให้ถูกต้อง");
      return;
    }
    const result = w * l;
    setArea(parseFloat(result.toFixed(2)));
  };

  return (
    <>
      <div className="w-1/2 mx-auto mt-20 mb-10 p-10 border rounded-2xl shadow-xl flex flex-col items-center">
        <h1 className="text-3xl font-bold text-green-600">
          คำนวณพื้นที่สี่เหลี่ยม
        </h1>

        <div className="w-full mt-6">
          <label className="block mb-2">ความกว้าง (เซนติเมตร)</label>
          <input
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            type="number"
            className="border p-2 rounded w-full"
            placeholder="เช่น 8"
          />

          <label className="block mt-4 mb-2">ความยาว (เซนติเมตร)</label>
          <input
            value={length}
            onChange={(e) => setLength(e.target.value)}
            type="number"
            className="border p-2 rounded w-full"
            placeholder="เช่น 12"
          />
        </div>

        {area !== null && (
          <div className="mt-6 text-xl text-center">
            พื้นที่ของสี่เหลี่ยมคือ:{" "}
            <span className="font-bold">{area} ตารางเซนติเมตร</span>
          </div>
        )}

        <button
          onClick={calculateRectangleArea}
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
