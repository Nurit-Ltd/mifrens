import Image from "next/image";
import Link from "next/link";
import closeICon from "../../assets/wager/close-button.png";
const WagerPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/wager-bg.svg')] bg-[#081626] text-white overflow-hidden relative">
        <div className="flex items-center justify-end pt-[24.5px] pr-[24.5px]">
          <Link href={"./battle-modes"} className="w-[30.39px] h-[30.39px]">
            <Image src={closeICon} alt="closeICon" className="" />
          </Link>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default WagerPage;
