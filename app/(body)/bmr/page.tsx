"use client";

import Image from "next/image";
import calculator from "../../../assets/images/calculator.png";
import Footer from "@/components/footer";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [bmi, setBmi] = useState<number | null>(null);
  const [bmr, setBmr] = useState<number | null>(null);
  const [status, setStatus] = useState("");

  const calculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    const a = parseInt(age);

    if (isNaN(h) || isNaN(w) || isNaN(a) || h <= 0 || w <= 0 || a <= 0) {
      alert("กรุณาป้อนข้อมูลให้ครบถ้วนและถูกต้อง");
      return;
    }

    // คำนวณ BMI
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

    // คำนวณ BMR (สูตร Harris-Benedict)
    let bmrValue = 0;
    if (gender === "male") {
      bmrValue = 88.362 + 13.397 * w + 4.799 * h - 5.677 * a;
    } else {
      bmrValue = 447.593 + 9.247 * w + 3.098 * h - 4.33 * a;
    }
    setBmr(parseFloat(bmrValue.toFixed(2)));
  };

  return (
    <>
      <div className="w-1/2 border border-grey-500 mx-auto mt-20 mb-10 p-20 flex flex-col items-center rounded-2xl shadow-xl">
        <Image src={calculator} alt="Calculator" width={200} />
        <h1 className="text-3xl font-bold text-green-600">
          BMR Calculator V.1.0
        </h1>
        <h1 className="text-3xl text-blue-600 mt-2">โปรแกรมคำนวณสุขภาพ</h1>
        <div className="flex flex-col w-full mt-4">
          <label className="mt-2">เพศ</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border border-gray-500 rounded p-2"
          >
            <option value="male">ชาย</option>
            <option value="female">หญิง</option>
          </select>

          <label className="mt-4">อายุ (ปี)</label>
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="border border-gray-500 rounded p-2"
            type="number"
            placeholder="เช่น 25"
          />

          <label className="mt-4">ส่วนสูง (เซนติเมตร)</label>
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
          onClick={calculate}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 rounded mt-5 w-full"
        >
          คำนวณ BMR
        </button>
        <Link href="/menu" className="text-blue-500 mt-5 ">
          ย้อนกลับ
        </Link>

        {(bmi !== null || bmr !== null) && (
          <div className="mt-5 text-center">
            {bmi !== null && (
              <>
                <p className="text-xl">
                  ค่า BMI ของคุณคือ: <span className="font-bold">{bmi}</span>
                </p>
                <p className="text-xl">
                  สถานะ:{" "}
                  <span className="font-bold text-green-600">{status}</span>
                </p>
              </>
            )}
            {bmr !== null && (
              <p className="text-xl mt-2">
                ค่า BMR ของคุณคือ:{" "}
                <span className="font-bold text-purple-600">
                  {bmr} kcal/วัน
                </span>
              </p>
            )}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
