"use client";

import Image from "next/image";
import calculator from "../assets/images/calculator.png";
import Footer from "@/components/footer";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  // สร้างตัวแปร router เพื่อใช้ในการเปลี่ยนเส้นทางไปยังหน้าอื่น
  const router = useRouter();
  // สร้างตัวแปร State สำหรับรหัสที่ผู้ใช้ป้อน
  const [ucode, setUcode] = useState("");

  const headleAccessWebClick = () => {
    // Validate รหัสที่ผู้ใช้ป้อน
    if (ucode == "") {
      alert("กรุณาป้อนรหัสเข้าใช้งาน");
      return;
    }

    if (ucode.toLowerCase() == "sau") {
      // ถ้ารหัสถูกต้อง ให้เปลี่ยนเส้นทางไปยังหน้า /calculator
      // window.location.href = "/menu";
      router.push("/menu");
    } else {
      alert("รหัสไม่ถูกต้อง");
      return;
    }
  };
  return (
    <>
      <div className="w-1/2 border border-grey-500 mx-auto mt-20 mb-10 p-20 flex flex-col items-center rounded-2xl shadow-xl ">
        <Image src={calculator} alt="Calculator" width={200} />
        <h1 className="text-3xl font-bold text-blue-600">
          Varity Calculator V.1.0
        </h1>
        <h1 className="text-3xl text-blue-600 mt-2">โปรแกรมคำนวณ</h1>
        <div className="flex flex-col w-full">
          <label className="mt-2">
            ป้อนรหัสเข้าใช้งาน{" "}
            <span className="text-green-500">(ชื่อย่อ ม.เอเชีย)</span>
          </label>
          <input
            value={ucode}
            onChange={(e) => setUcode(e.target.value)}
            className="border border-gray-500 rounded p-2 "
            type="text"
          />
        </div>
        <button
          type="button"
          onClick={headleAccessWebClick}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 rounded mt-5 w-full"
        >
          เข้าใช้งาน
        </button>
      </div>
      <Footer />
    </>
  );
}
