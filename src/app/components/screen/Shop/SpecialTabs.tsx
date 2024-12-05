import Image from "next/image";
import sectionIcon from "../../../../assets/home/section-home.svg";

const SpecialTabs = () => {
  return (
    <div className="w-[590px] lg:w-[656px] h-[288px] rounded border-[.5px] border-white/[10%] bg-[#293557]/[20%] backdrop-blur pt-[15px] pl-3 pr-[14px]">
      <div className="w-full h-[136px] rounded border-[.5px] border-white/[10%] bg-[#293557]/[20%] backdrop-blur flex items-center gap-1">
        <div className="ml-2 w-[133px] h-full border"></div>
        <div className="px-2 flex items-center gap-[23px] rounded backdrop-blur">
          <div className="space-y-[2px]">
            <h4 className="text-sm font-medium text-white">Daily Claim Bot</h4>
            <p className="max-w-[333px] text-[10px] leading-[15.5px] tracking-[-1%] text-[#979EAC]">
              Automate your daily rewards for just 1 TON/month. Never miss
              out—stay rewarded effortlessly
            </p>
            <div className="flex items-center gap-1">
              <Image
                src={sectionIcon}
                alt="section icon"
                className="rotate-90 w-3 h-3"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialTabs;
