import Image from "next/image";
import sectionIcon from "../../../../assets/home/section-home.svg";
import character from "../../../../assets/searching-opp/character.png";

const CharacterPart = () => {
  return (
    <div className="pt-[60px] px-8 pb-10">
      <div className="w-[174px] h-[181px] rounded border-[.5px] border-white/[12%] bg-[#293557]/[20%] backdrop-blur overflow-hidden relative z-20 flex items-center justify-center">
        <div className="w-[149px]">
          <Image src={character} alt="character" />
        </div>
        <div className="absolute bottom-0">
          <div className="w-[173px] h-[46px] bg-[#1E2A4C] backdrop-blur rounded-bl rounded-br relative">
            <div className="bg-[#051F45] absolute w-[46px] h-[23px] bottom-[11.5px] left-[-11.5px] -rotate-90">
              <div className="w-[46px] h-[23px] flex items-center justify-center gap-1">
                <Image
                  src={sectionIcon}
                  alt="sectionIcon"
                  className="rotate-90 w-3 h-3"
                />
                <h5 className="text-[10px] text-white/[50%] tracking-[-1%]">
                  TON
                </h5>
              </div>
            </div>
            <div className="pl-[33px] py-[5px]">
              <h4 className="text-sm font-medium text-white leading-[21px] tracking-[-1%]">
                SIR M’FREN
              </h4>
              <div className="flex items-center gap-[3px]">
                <h5 className="text-[10px] text-white/[50%] tracking-[-1%]">
                  LVL
                </h5>
                <h5 className="text-[10px] font-semibold text-[#E7E9EC] tracking-[-1%]">
                  1
                </h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterPart;
