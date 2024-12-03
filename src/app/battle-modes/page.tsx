import BattleAllCard from "../components/screen/BattleModes/BattleAllCard";
import CommonNav from "../components/shared/Navbar/CommonNav";

const BattlePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/battle-now-page-bg.svg')] bg-[#081626] text-white overflow-hidden relative">
        <CommonNav navTitle="BATTLE MODES" backLink="/home" />
        <BattleAllCard />
        <div className="absolute top-[310.25px] left-[641px]">
          <button className="w-[147px] h-8 next-button rounded flex items-center justify-center font-semibold text-darkBlue relative z-20">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BattlePage;
