import Image from "next/image";
import calculator from "../../assets/images/calculator.png";
import Shapes from "../../assets/images/shapes.png";
import Link from "next/link";
import Footer from "@/components/footer";

export default function Page() {
  return (
    <>
      <div className="w-1/2 border border-grey-500 mx-auto mt-20 mb-10 p-20 flex flex-col items-center rounded-2xl shadow-xl">
        <Image src={calculator} alt="Calculator" width={150} />
        <h1 className="text-xl text-blue-600 font-bold mt-5">
          Varity Calculator V.1.0
        </h1>
        <h1 className="text-xl text-blue-600 mt-2 mb-5">
          โปรแกรมคำนวณพื้นที่รูปทรง
        </h1>
        <div className="w-full flex justify-center flex-wrap gap-4">
          <Link
            href="/shape/circle"
            className="text-xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center w-40"
          >
            <Image src={Shapes} alt="Circle" width={60} className="mx-auto" />
            วงกลม
          </Link>
          <Link
            href="/shape/square"
            className="text-xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center w-40"
          >
            <Image src={Shapes} alt="Square" width={60} className="mx-auto" />
            สี่เหลี่ยม
          </Link>
          <Link
            href="/shape/triangle"
            className="text-xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center w-40"
          >
            <Image src={Shapes} alt="Triangle" width={60} className="mx-auto" />
            สามเหลี่ยม
          </Link>
        </div>
        <Link href="/menu" className="text-blue-500 mt-5 ">
          ย้อนกลับ
        </Link>
      </div>
      <Footer />
    </>
  );
}
