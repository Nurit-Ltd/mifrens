import Image from "next/image";
import bShadow from "../../assets/home/battle-shadow.svg";
import nife from "../../assets/home/battleknife.svg";
import buttonShapes from "../../assets/home/button-shape.svg";
import characterBig from "../../assets/home/character-big.svg";
import Community from "../../assets/home/community.svg";
import Leaderboard from "../../assets/home/leader-board.svg";
import sectionIcon from "../../assets/home/section-home.svg";
import shop from "../../assets/home/shop.svg";
import TournamentFarm from "../../assets/home/tournament-frame-shadow.svg";
import Tournaments from "../../assets/home/tournaments.svg";
import DailyClaims from "../components/screen/Home/DailyClaims";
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
        <div className="absolute top-[75px] left-[34.67px]  from-categories rounded">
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
        {/* Upgrade button */}
        <div className=" absolute top-[127px] left-[58px]">
          <button className="w-[70px] h-[28px] upgrade-button text-[10px] text-[#E7E9EC] relative">
            Upgrade
            <div className=" absolute bottom-[2px] left-1/2 transform -translate-x-1/2">
              <Image src={buttonShapes} alt="buttonShapes" />
            </div>
          </button>
        </div>
        {/* all details button */}
        <div className="w-[334px] h-[206px] absolute left-[446px] top-[113px] space-y-2.5">
          <button className="w-[334px] h-[70px] bg-[url('/battle-now.svg')] pl-[14px] py-[14px] border border-white/[30%] flex items-center gap-2.5 rounded">
            <div className="w-11 h-11 relative">
              <div className="w-[44px] h-11 absolute top-0  right-0">
                <Image
                  src={bShadow}
                  alt="bShadow"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className=" absolute top-0 left-0 right-0 bottom-0 z-20">
                <Image src={nife} alt="nife" />
              </div>
            </div>

            <div>
              <h4 className="text-sm text-start font-semibold text-[#C9D15E]">
                Battle Now
              </h4>
              <h5 className="text-[10px] text-[#C5C9D1] tracking-[-1%]">
                Access quick PvP matches
              </h5>
            </div>
          </button>
          <div className="w-[334px] h-[70px] match-detail rounded relative z-10">
            <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[333px] overflow-hidden h-[69px] bg-[#102237] match-detail-inner rounded z-30 pl-[14px] py-[14px] flex items-center gap-2.5">
              <div className="w-[42px] h-[42px] relative">
                <div className="w-[42px] h-[42px] absolute top-0  right-0">
                  <Image
                    src={TournamentFarm}
                    alt="TournamentFarm"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className=" absolute top-0 left-0 right-0 bottom-0 z-20">
                  <Image src={Tournaments} alt="Tournaments" />
                </div>
              </div>

              <div>
                <h4 className="text-sm text-start font-semibold text-[#C9D15E]">
                  Tournaments
                </h4>
                <h5 className="text-[10px] text-[#C5C9D1] tracking-[-1%]">
                  Enter the tournament lobby
                </h5>
              </div>
            </button>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-[104.67px] h-[46px] match-detail rounded relative z-10">
              <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[103.67px] h-[45px] overflow-hidden bg-[#102237] match-detail-inner rounded z-30 flex flex-col gap-1 items-center justify-center">
                <Image src={shop} alt="shop" />
                <h5 className="text-[10px] text-white text-center tracking-[-1%]">
                  Shop
                </h5>
              </button>
            </div>
            <div className="w-[104.67px] h-[46px] match-detail rounded relative z-10">
              <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[103.67px] h-[45px] overflow-hidden bg-[#102237] match-detail-inner rounded z-30 flex flex-col gap-1 items-center justify-center">
                <Image src={Leaderboard} alt="Leaderboard" />
                <h5 className="text-[10px] text-white text-center tracking-[-1%]">
                  Leaderboard
                </h5>
              </button>
            </div>
            <div className="w-[104.67px] h-[46px] match-detail rounded relative z-10">
              <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[103.67px] h-[45px] overflow-hidden bg-[#102237] match-detail-inner rounded z-30 flex flex-col gap-[2px] items-center justify-center">
                <Image src={Community} alt="Community" />
                <h5 className="text-[10px] text-white text-center tracking-[-1%]">
                  Community
                </h5>
              </button>
            </div>
          </div>
        </div>
        <div className="absolute top-[253px] left-[135px] z-30">
          <DailyClaims />
        </div>
      </div>
    </div>
  );
};

export default Homepage;
