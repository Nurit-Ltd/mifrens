import Image from "next/image";
import cardPic from "../../../../assets/battle-now/battle-card-2.png";

const BattleAllCard = () => {
  return (
    <div className="pt-[50px] px-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="p-1.5 h-[192px] rounded-lg space-y-1 battle-single-card-2">
          <div className="w-full h-[127px]">
            <Image
              src={cardPic}
              alt="cardPic"
              className="w-full h-full rounded-tr rounded-tl"
            />
          </div>
          <div className="px-2 pt-0.5 pb-2.5">
            <h4 className="text-sm font-semibold text-white tracking-[-1%]">
              Cross-Chain Brawl
            </h4>
            <p className="text-[10px] text-[#C5C9D1] tracking-[-1%]">
              Opponent from opposite blockchain
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattleAllCard;
