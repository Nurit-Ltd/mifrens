import Image from "next/image";
import characterBig from "../../assets/home/character-big.svg";
import sectionIcon from "../../assets/home/section-home.svg";
import HomeNav from "../components/shared/Navbar/HomeNav";

const Homepage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="w-[812px] h-[375px] bg-[url('/home-bg-forest.svg')] bg-[#081626] text-white relative">
        <HomeNav />
        {/* character image */}
        <div className=" absolute top-0 left-[138px] pointer-events-none z-20">
          <Image src={characterBig} alt="characterBig" className="" />
        </div>
        {/* from categories */}
        <div className="absolute top-[75px] left-[34.67px] pointer-events-none from-categories rounded">
          <div className="w-[196px] h-[52px] relative">
            <div className="bg-[#051F45] absolute w-[52px] h-[23px] bottom-[14.5px] left-[-14.5px] -rotate-90 rounded-tl rounded-tr">
              <div className="w-[52px] h-[23px] flex items-center justify-center gap-1">
                <Image
                  src={sectionIcon}
                  alt="sectionIcon"
                  className="rotate-90"
                />
                <h5 className="text-[10px] text-white/[50%] tracking-[-1%]">
                  TON
                </h5>
              </div>
            </div>
            <div className="ml-[23px] pl-4 py-[9px]">
              <h4 className="text-sm font-medium text-white leading-[21px] tracking-[-1%]">
                SIR M’FREN
              </h4>
              <div className="flex items-center gap-[3px]">
                <h5 className="text-[10px] text-white/[50%] tracking-[-1%]">
                  LVL
                </h5>
                <h5 className="text-[10px] font-semibold text-[#E7E9EC] tracking-[-1%]">
                  0
                </h5>
              </div>
            </div>
          </div>
        </div>
        {/* all details */}

        <div className="w-[334px] h-[206px] absolute left-[446px] top-[113px] space-y-2.5">
          <div className="w-[334px] h-[70px]"></div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
