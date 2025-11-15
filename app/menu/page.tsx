import Image from "next/image";
import calculator from "../../assets/images/calculator.png";
import money from "../../assets/images/money.png";
import Bmi from "../../assets/images/bmi.png";
import Bmr from "../../assets/images/bmr.png";
import Shapes from "../../assets/images/shapes.png";
import Link from "next/link";
import Footer from "@/components/footer";
export default function Page() {
  return (
    <>
      <div className="w-1/2 border border-grey-500 mx-auto mt-20 mb-10 p-20 flex flex-col items-center rounded-2xl shadow-xl ">
        <Image src={calculator} alt="Calculator" width={150} />
        <h1 className="text-xl text-blue-600 font-bold mt-5">
          Varity Calculator V.1.0
        </h1>
        <h1 className="text-xl text-blue-600 mt-2 mb-5">โปรแกรมคำนวณ</h1>
        <div className="w-full  flex justify-center">
          <Link
            href="/moneyshare"
            className="text-2xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center mx-2"
          >
            <Image
              src={money}
              alt="Money"
              width={60}
              className="mx-auto"
            ></Image>
            ไปที่การแชร์เงิน
          </Link>
          <Link
            href="/bmi"
            className="text-2xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center mx-2"
          >
            <Image src={Bmi} alt="BMI" width={60} className="mx-auto"></Image>
            BMI
          </Link>

          <Link
            href="/bmr"
            className="text-2xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center mx-2"
          >
            <Image src={Bmr} alt="BMR" width={60} className="mx-auto"></Image>
            BMR
          </Link>

          <Link
            href="/shape"
            className="text-2xl text-white bg-blue-600 px-5 py-2 rounded-xl text-center mx-2"
          >
            <Image
              src={Shapes}
              alt="Shapes"
              width={60}
              className="mx-auto"
            ></Image>
            พื้นที่รูปทรง
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
