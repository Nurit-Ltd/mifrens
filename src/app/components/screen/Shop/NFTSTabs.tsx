import Image from "next/image";
import shopPic from "../../../../assets/shop/cartoon.jpg";
import coin from "../../../../assets/shop/coinRef.png";

const NFTSTabs = () => {
  return (
    <div className="w-[656px] rounded border-[.5px] border-white/[10%] bg-[#293557]/[20%] backdrop-blur px-4 pt-4 grid grid-cols-4 gap-4">
      <div className="h-[173px] border-[.5px] border-white/[12%] bg-[#293557]/[20%] rounded backdrop-blur">
        <div className="w-full h-[141.43px]">
          <Image
            src={shopPic}
            alt="shopPic"
            className="w-full h-full rounded-tl rounded-tr pt-[0.57px] pl-[0.57px]"
          />
        </div>

        <div className="mt-[5px] flex items-center justify-center">
          <div className="flex items-center gap-1">
            <div className="w-[11.93px] h-3">
              <Image src={coin} alt="coin" />
            </div>
            <p className="text-sm font-medium tracking-[-1%] text-white">
              1,000
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTSTabs;
