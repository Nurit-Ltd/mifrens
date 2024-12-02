import Image from "next/image";
import frameTitle from "../../../../assets/upgrade-character/frame-title.svg";

const UpgradeLoading = () => {
  return (
    <div>
      <div className="flex items-center justify-center mt-3">
        <div className="w-[394px] flex flex-col items-center justify-center">
          <Image src={frameTitle} alt="frameTitle" />
          <h2 className="text-[37.86px] text-white tracking-[2%] font-medium">
            Upgrading
          </h2>
        </div>
        <div className="absolute top-[111.7px] left-[127.3px]">
          <div className="w-[558.25px] h-[111.61px] level-upgrading flex items-center justify-between px-[18.23px]">
            <div className="w-[79.75px] h-full flex flex-col items-center">
              <p className="text-[18.23px] leading-[28.25px] tracking-[-1%] text-white/[50%]">
                Level
              </p>
              <h3 className="text-[61px] mt-[-12px] font-semibold  text-[#E7E9EC] tracking-[-1%]">
                01
              </h3>
            </div>
            <div className="w-[79.75px] h-full flex flex-col items-center">
              <p className="text-[18.23px] leading-[28.25px] tracking-[-1%] text-white/[50%]">
                Level
              </p>
              <h3
                className="text-[61px] mt-[-12px] font-semibold  text-[#E7E9EC] tracking-[-1%] text-gradient-next"
                style={{
                  textShadow: "0px 0px 22.56px #b5c02ca3",
                }}
              >
                02
              </h3>
            </div>
          </div>
        </div>
        <div className="absolute top-[241.82px] left-[300px]">
          <h4 className="text-xs text-[#C5C9D1]">
            M’Fren has been upgrade to Level 2
          </h4>
        </div>
      </div>
    </div>
  );
};

export default UpgradeLoading;
