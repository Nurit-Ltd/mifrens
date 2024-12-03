import CommonNav from "../components/shared/Navbar/CommonNav";

const BattlePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/upgrade-cha-page-bg.svg')] bg-[#081626] text-white overflow-hidden">
        <CommonNav navTitle="BATTLE MODES" backLink="/home" />
      </div>
    </div>
  );
};

export default BattlePage;
