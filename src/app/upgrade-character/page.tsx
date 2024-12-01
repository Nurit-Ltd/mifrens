"use client";
import Image from "next/image";
import { useState } from "react";
import rightIcon from "../../assets/upgrade-character/arrow-right.svg";
import categoriesIcon from "../../assets/upgrade-character/categories-icon.svg";
import Coin from "../../assets/upgrade-character/f-coin.svg";
import upDateChaLight from "../../assets/upgrade-character/light-up-cha.svg";
import rightOne from "../../assets/upgrade-character/right-1.svg";
import rightTwo from "../../assets/upgrade-character/right-2.svg";
import rightThree from "../../assets/upgrade-character/right-3.svg";
import upCharacter from "../../assets/upgrade-character/up-character-4x.png";
import DataTable from "../components/screen/UpgradeCharacter/DataTable";
import UpgradeModal from "../components/screen/UpgradeCharacter/UpgradeModal";
import UpgradeChaNav from "../components/shared/Navbar/UpgradeChaNav";

const UpgradeCharacterPage = () => {
  const [level, setLevel] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  const handleUpgradeClick = () => {
    setIsModalOpen(true);
    setIsUpgrading(true);
    setIsDisabled(true);

    // Simulate upgrade process
    setTimeout(() => {
      setIsUpgrading(false);
      setLevel(2);
      setTimeout(() => setIsModalOpen(false), 1500);
    }, 3000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/upgrade-cha-page-bg.svg')] bg-[#081626] text-white overflow-hidden">
        <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/upgrade-cha-page-bg-light.svg')] text-white relative overflow-hidden">
          <UpgradeChaNav />
          {/* character part left side */}
          <div className="absolute top-[34.36px] left-[-29px]">
            <Image src={upDateChaLight} alt="upDateChaLight" />
          </div>
          <div className="absolute top-[3px] left-[61px] z-30">
            <div className="w-[235px] h-full">
              <Image
                alt={"image"}
                src={upCharacter}
                className="w-full h-full"
              />
            </div>
          </div>
          {/* right side */}
          {/* character Heading part */}
          <div className="absolute top-[58px] left-[325px]">
            <div className="h-[49px] w-[291px] relative flex justify-between">
              <div className="w-[123px] h-[29px] upCharacter-title-bg flex items-center justify-center gap-1 rounded-sm">
                <Image src={categoriesIcon} alt="categoriesIcon" />
                <h4 className="text-sm tracking-[-1%] font-medium text-white uppercase">
                  SIR M’FREN
                </h4>
              </div>
              <div className="absolute top-[38px]">
                <div className="w-[229.8px] h-[4.62px] progress-bg rounded-tr-[0.69px]"></div>
              </div>
              <div className=" absolute top-[23px] left-[179px]">
                <p
                  className="text-[10px] font-semibold text-white tracking-[-1%]"
                  style={{
                    WebkitTextStroke: "0.6px #295812",
                  }}
                >
                  300/300
                </p>
              </div>
              <div className="w-[35px] h-[49px] flex flex-col items-center">
                <p className="text-[8px] leading-[12.4px] tracking-[-1%] text-white/[50%]">
                  Level
                </p>
                <h3 className="text-[27px] font-semibold leading-[41px] text-[#E7E9EC] tracking-[-1%]">
                  0{level}
                </h3>
              </div>
            </div>
          </div>
          {/* data table part */}
          <div className="absolute top-[122.14px] left-[325px]">
            <DataTable />
          </div>
          {/* bottom part */}
          <div className="absolute top-[309px] left-[325px]">
            <div className="flex items-center justify-between w-[245px] h-[49px] pt-[3px] px-2 level-main">
              <div className="w-[35px]  flex flex-col items-center">
                <p className="text-[8px] leading-[12.4px] tracking-[-1%] text-white/[50%]">
                  Level
                </p>
                <h3 className="text-[27px] mt-[-5px] font-semibold  text-[#E7E9EC] tracking-[-1%]">
                  0{level}
                </h3>
              </div>
              <div className="w-[82.5px]  flex items-center justify-center">
                <Image src={rightOne} alt="rightOne" />
                <Image src={rightTwo} alt="rightTwo" className="ml-[-8px]" />
                <Image
                  src={rightThree}
                  alt="rightThree"
                  className="ml-[-8px]"
                />
              </div>
              <div className="w-[35px] flex flex-col items-center">
                <p className="text-[8px] leading-[12.4px] tracking-[-1%] text-white/[50%]">
                  Level
                </p>
                <div
                  className="text-[27px] mt-[-5px] font-semibold text-gradient-next  tracking-[-1%]"
                  style={{
                    textShadow: "0px 0px 9.9px #b5c02ca3",
                  }}
                >
                  0{level + 1}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-[323.5px] left-[680px]">
            <button
              onClick={handleUpgradeClick}
              disabled={isDisabled}
              className={`w-[108px] h-[32px] button-bg rounded flex items-center justify-center gap-[3px] relative ${
                isDisabled ? "bg-gray-400 cursor-default " : "bg-orange-400"
              }`}
            >
              <div className="flex items-center gap-1">
                <Image src={Coin} alt="Coin" />
                <span className="text-xs font-semibold text-[#0C1A35]">
                  1,000
                </span>
              </div>
              <Image src={rightIcon} alt="rightIcon" />
              <div className="absolute bottom-[1px] left-1/2 transform -translate-x-1/2 w-[69px] h-[.97px] button-line"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {isUpgrading ? (
          <div>
            <h3 className="text-lg font-bold mb-4">Upgrading...</h3>
            <p>
              Loading Level {level} → Level {level + 1}
            </p>
          </div>
        ) : (
          <div>
            <h3 className="text-lg font-bold mb-4">Upgrade Successful!</h3>
            <p>Now at Level {level}</p>
          </div>
        )}
      </UpgradeModal>
    </div>
  );
};

export default UpgradeCharacterPage;
