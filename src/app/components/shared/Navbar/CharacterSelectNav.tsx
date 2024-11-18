import Image from "next/image";
import coin from "../../../../assets/character-select/f-coin.svg";

const CharacterSelectNav = () => {
  return (
    <nav className="w-full px-6 h-10 bg-[#0C17244D]/[30%] flex items-center justify-between nav-border">
      <div className="w-[142px] h-6 nav-select-char flex items-center justify-center">
        <h4 className="text-[13px] font-semibold tracking-[-1%] text-white uppercase">
          Character select
        </h4>
      </div>
      <div className="flex items-center gap-[9px]">
        <div className="w-[97px] h-[22px] pl-1 py-1 pr-2 bg-gradient-to-r from-[#1E54994D] to-[#0A1C334D] coin-nav border border-[#59677c] rounded flex items-center gap-1">
          <Image src={coin} alt="coin" />
        </div>
      </div>
    </nav>
  );
};

export default CharacterSelectNav;
