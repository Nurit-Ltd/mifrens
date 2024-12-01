"use client";
import Image from "next/image";
import { useState } from "react";
import upDateChaLight from "../../assets/upgrade-character/light-up-cha.svg";
import upCharacter from "../../assets/upgrade-character/up-character-4x.png";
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
          <div className="absolute top-[4px] left-[61px] z-30">
            <div className="w-[235px] h-full">
              <Image
                alt={"image"}
                src={upCharacter}
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="absolute top-[60.65px] left-[325px]">
            <div className="flex items-center gap-1">
              <h4>SIR M’FREN</h4>
              <h5>300/300</h5>
              <div>
                Level
                <h3 className="text-3xl">{level}</h3>
              </div>
            </div>
          </div>
          <div className="absolute top-[309px] left-[325px] flex gap-11">
            <div className="flex items-center justify-between w-[245px]">
              <div>Level 01</div>
              <div>Level 02</div>
            </div>
            <button
              onClick={handleUpgradeClick}
              disabled={isDisabled}
              className={`px-4 py-2 text-white font-bold rounded transition ${
                isDisabled ? "bg-gray-400 cursor-default " : "bg-orange-400"
              }`}
            >
              {isDisabled ? "Upgraded" : "Upgrade Level"}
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
