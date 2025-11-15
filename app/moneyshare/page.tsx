"use client";

import Image from "next/image";
import calculator from "../../assets/images/calculator.png";
import money from "../../assets/images/money.png";
import { useState } from "react";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Page() {
  const [moneyInput, setMoneyInput] = useState("");
  const [person, setPerson] = useState("");
  const [moneyshare, setMoneyshare] = useState("0.00");
  const handleCalClick = () => {
    // Validate
    if (moneyInput == "" || person == "" || person == "0") {
      alert("กรุณาป้อนข้อมูลให้ครบถ้วน");
      return;
    }
    if (isNaN(parseFloat(moneyInput)) || isNaN(parseFloat(person))) {
      alert("กรุณาป้อนข้อมูลเป็นตัวเลขเท่านั้น");
      return;
    }
    // คำนวณ
    const result = parseFloat(moneyInput) / parseFloat(person);
    setMoneyshare(result.toFixed(2));
  };
  const handleCancel = () => {
    setMoneyInput("");
    setPerson("");
    setMoneyshare("0.00");
  };

  return (
    <>
      <div className="w-1/2 border border-grey-500 mx-auto mt-20 mb-10 p-20 flex flex-col items-center rounded-2xl shadow-xl ">
        <Image src={calculator} alt="Calculator" width={100} />
        <h1 className="text-xl text-blue-600 font-bold mt-5">
          Varity Calculator V.1.0
        </h1>
        <h1 className="text-xl text-blue-600 mt-2 mb-5">โปรแกรมคำนวณ</h1>
        <div className="w-full border border-blue-300 flex flex-col items-center p-5 rounded-xl">
          <Image src={money} alt="Money" width={50} />
          <h1 className="text-xl text-blue-600 mt-2 mb-5">แชร์เงินกันเถอะ</h1>
          <div className="w-full flex flex-col ">
            <label>ป้อนเงิน (บาท)</label>
            <input
              type="text"
              value={moneyInput}
              onChange={(e) => setMoneyInput(e.target.value)}
              className="border border-grey-300 p2 rounded"
            />
          </div>

          <div className="w-full flex flex-col mt-3 ">
            <label>ป้อนคน</label>
            <input
              type="text"
              value={person}
              onChange={(e) => setPerson(e.target.value)}
              className="border border-grey-300 p2 rounded"
            />
          </div>

          <button
            onClick={handleCalClick}
            className="w-full text-lg text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-x1 text-center mt-5 cursor-pointer"
          >
            คำนวณ
          </button>

          <button
            onClick={handleCancel}
            className="w-full text-lg text-white bg-red-600 hover:bg-red-700 px-5 py-2 rounded-x1 text-center mt-5 cursor-pointer"
          >
            ยกเลิก
          </button>

          <div className="w-full justify-center flex mt-5 items-center text-center">
            <span>หารกันคนละ</span>
            <span className="font-bold text-5xl text-red-600 mx-2">
              {moneyshare}
            </span>
            <span>บาท</span>
          </div>
        </div>
        <Link className="text-blue-600 hover:underline mt-5" href="/menu">
          กลับสู่หน้าหลัก
        </Link>
      </div>
      <Footer />
    </>
  );
}
