"use client";

import Image from "next/image";
import calculator from "../../../assets/images/calculator.png";
import Footer from "@/components/footer";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      alert("กรุณาป้อนข้อมูลที่ถูกต้อง");
      return;
    }

    const bmiValue = w / ((h / 100) * (h / 100));
    setBmi(parseFloat(bmiValue.toFixed(2)));

    if (bmiValue < 18.5) {
      setStatus("น้ำหนักน้อย");
    } else if (bmiValue < 24.9) {
      setStatus("น้ำหนักปกติ");
    } else if (bmiValue < 29.9) {
      setStatus("น้ำหนักเกิน");
    } else {
      setStatus("อ้วน");
    }
  };

  return (
    <>
      <div className="w-1/2 border border-grey-500 mx-auto mt-20 mb-10 p-20 flex flex-col items-center rounded-2xl shadow-xl">
        <Image src={calculator} alt="Calculator" width={200} />
        <h1 className="text-3xl font-bold text-green-600">
          BMI Calculator V.1.0
        </h1>
        <h1 className="text-3xl text-blue-600 mt-2">โปรแกรมคำนวณ BMI</h1>
        <div className="flex flex-col w-full mt-4">
          <label className="mt-2">ส่วนสูง (เซนติเมตร)</label>
          <input
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="border border-gray-500 rounded p-2"
            type="number"
            placeholder="เช่น 170"
          />
          <label className="mt-4">น้ำหนัก (กิโลกรัม)</label>
          <input
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="border border-gray-500 rounded p-2"
            type="number"
            placeholder="เช่น 65"
          />
        </div>
        <button
          type="button"
          onClick={calculateBMI}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 rounded mt-5 w-full"
        >
          คำนวณ BMI
        </button>
        <Link href="/menu" className="text-blue-500 mt-5 ">
          ย้อนกลับ
        </Link>
        {bmi !== null && (
          <div className="mt-5 text-center">
            <p className="text-xl">
              ค่า BMI ของคุณคือ: <span className="font-bold">{bmi}</span>
            </p>
            <p className="text-xl">
              สถานะ: <span className="font-bold text-green-600">{status}</span>
            </p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
