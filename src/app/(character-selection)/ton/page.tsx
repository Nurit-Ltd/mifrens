"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import characterOne from "../../../assets/character-select/characters-one.svg";
import characterTwo from "../../../assets/character-select/characters-two.svg";
import light from "../../../assets/character-select/light.svg";
import slabShadow from "../../../assets/character-select/slab-shadow.svg";
import slab from "../../../assets/character-select/slab.svg";
import frameDots from "../../../assets/dots-frame.svg";

const TonPage = () => {
  // State to track the selected character
  const [selectedCharacter, setSelectedCharacter] = useState("characterOne");

  return (
    <div className="w-full h-full border border-green-600">
      <div className="w-[348px] h-[302px] border border-red-500 relative">
        <div className="flex items-center justify-center">
          <div className="w-[188px] h-[29px] px-2 story-shapes flex items-center justify-center relative">
            <h4 className="text-xs font-medium tracking-[6%] text-center text-white">
              {selectedCharacter === "characterOne" ? "SIR M’FREN" : "NOT"}
            </h4>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Image
                src={frameDots}
                alt="frameDots"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 top-[18px] left-1/2 transform -translate-x-1/2 z-30">
          {selectedCharacter === "characterOne" && (
            <Image src={characterOne} alt="Character One" />
          )}
          {selectedCharacter === "characterTwo" && (
            <Image src={characterTwo} alt="Character Two" />
          )}
        </div>
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-10">
          <div className="relative">
            <Image src={slab} alt="slab" />
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
              <Image
                src={slabShadow}
                alt="slabShadow"
                className="w-[108px] h-full"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 top-0 z-20">
          <Image src={light} alt="light" />
        </div>
      </div>

      <div className="absolute top-9 left-0 flex gap-3">
        {/* Buttons to switch characters */}
        <button
          className={`px-4 py-2 ${
            selectedCharacter === "characterOne"
              ? "bg-blue-500 text-white"
              : "bg-gray-200"
          }`}
          onClick={() => setSelectedCharacter("characterOne")}
        >
          ChaOne
        </button>
        <button
          className={`px-4 py-2 ${
            selectedCharacter === "characterTwo"
              ? "bg-blue-500 text-white"
              : "bg-gray-200"
          }`}
          onClick={() => setSelectedCharacter("characterTwo")}
        >
          ChaTwo
        </button>
      </div>
      <div className="absolute bottom-6 right-7">
        <Link
          href={"./sol"}
          className="w-[116px] h-8 next-button-character rounded flex items-center justify-center font-semibold text-darkBlue relative z-20"
        >
          Next
        </Link>
      </div>
    </div>
  );
};

export default TonPage;
