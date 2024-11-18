import Image from "next/image";
import React from "react";
import crown from "../../../../assets/crown.svg";
import frameDots from "../../../../assets/dots-frame.svg";
import crownTwo from "../../../../assets/main-crown.svg";
import bgForest from "../../../../assets/modal-bg-forest.svg";

type PlayNowModalProps = {
  closeModal: () => void;
};

const PlayNowModal: React.FC<PlayNowModalProps> = ({ closeModal }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="w-[812px] h-[375px] bg-[#081626] relative">
        <div className="relative z-20 pt-[52px] pl-[87px] flex gap-5">
          <div className="w-[204px] h-[271px] rounded p-1 bg-[#29355733]/[20%] frame-shape relative">
            <Image src={crown} alt="crown" className="w-full h-full" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Image src={crownTwo} alt="crownTwo" className="w-full h-full" />
            </div>
          </div>
          <div>
            <div className="w-[396px] h-[29px] px-2 story-shapes flex items-center justify-center relative">
              <h4 className="text-xs font-medium tracking-[6%] text-center text-white">
                STORY
              </h4>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Image
                  src={frameDots}
                  alt="frameDots"
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-end">
              <h4 className="w-[354px] text-xs leading-6 tracking-[1%] text-white/[70%]">
                In the vast and dynamic expanse of the Cryptoverse, powerful
                blockchains—
                <span className="font-bold">
                  Ethereum, Solana, Binance Smart Chain (BSC), TON
                </span>
                , and more—are gearing up for an epic confrontation. An ancient
                prophecy has foretold the emergence of the legendary Bull Crown,
                an artifact that bestows unparalleled power, prestige, and
                untold riches upon the blockchain that claims it.
              </h4>
            </div>
          </div>
        </div>
        <div className="pt-1.5 pr-7 flex items-center justify-end relative z-20">
          <button className="w-[147px] h-8 next-button rounded flex items-center justify-center font-semibold text-darkBlue">
            Next
          </button>
        </div>
        <div className=" absolute top-0 left-0 right-0 z-10">
          <Image src={bgForest} alt="" />
        </div>
      </div>
    </div>
  );
};

export default PlayNowModal;
