"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import bottomLeftColor from "../../../assets/character-select/bottom-left-color-tri.svg";
import bottomLeft from "../../../assets/character-select/bottom-left-tri.svg";
import bottomRightColor from "../../../assets/character-select/bottom-right-color-tri.svg";
import bottomRight from "../../../assets/character-select/bottom-right-tri.svg";
import characterOne from "../../../assets/character-select/characters-one.svg";
import characterSmOne from "../../../assets/character-select/characters-sm-one.svg";
import characterSmTwo from "../../../assets/character-select/characters-sm-two.svg";
import characterTwo from "../../../assets/character-select/characters-two.svg";
import light from "../../../assets/character-select/light.svg";
import slabShadow from "../../../assets/character-select/slab-shadow.svg";
import slab from "../../../assets/character-select/slab.svg";
import bgGlow from "../../../assets/character-select/sm-characters-glow.svg";
import topLeftColor from "../../../assets/character-select/top-left-color-tri.svg";
import topLeft from "../../../assets/character-select/top-left-tri.svg";
import topRightColor from "../../../assets/character-select/top-right-color-tri.svg";
import topRight from "../../../assets/character-select/top-right-tri.svg";
import frameDots from "../../../assets/dots-frame.svg";

// Character data
const characters = [
  {
    id: "characterOne",
    name: "SIR M’FREN",
    image: characterOne,
    smImage: characterSmOne,
  },
  {
    id: "characterTwo",
    name: "NOT",
    image: characterTwo,
    smImage: characterSmTwo,
  },
];

const TonPage = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(characters[0].id);

  return (
    <div className="w-full h-full border border-green-600">
      <div className="w-[348px] h-[302px] border border-red-500 relative">
        <div className="flex items-center justify-center">
          <div className="w-[188px] h-[29px] px-2 story-shapes flex items-center justify-center relative">
            <h4 className="text-xs font-medium tracking-[6%] text-center text-white">
              {characters.find((char) => char.id === selectedCharacter)?.name}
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
          <Image
            src={
              characters.find((char) => char.id === selectedCharacter)?.image
            }
            alt={selectedCharacter}
          />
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

      <div className="absolute top-9 left-0 flex gap-[10.8px]">
        {/* Dynamically generate buttons */}
        {characters.map((character) => (
          <div
            key={character.id}
            onClick={() => setSelectedCharacter(character.id)}
            className={`w-[57.11px] h-[54px] bg-[#0D1331]/[50%]  rounded-[4.91px] flex items-center justify-center relative ${
              selectedCharacter === character.id
                ? "border-[1.35px] active-sm-character border-[#C9D15E]"
                : " border-[.68px] border-white/[12%]"
            }`}
          >
            <div
              className={`w-[53.56px] h-[50px] border-[.27px]  rounded-[2.7px] border-opacity-20 relative z-30 ${
                selectedCharacter === character.id
                  ? "border-[#C3CB57]"
                  : "border-[#D9D9D9]"
              } `}
            >
              {selectedCharacter === character.id ? (
                <div>
                  <div className="absolute top-[1.2px] left-[1.2px]">
                    <Image src={topLeftColor} alt="topLeftColor" />
                  </div>
                  <div className="absolute top-[1.2px] right-[1.2px]">
                    <Image src={topRightColor} alt="topRightColor" />
                  </div>
                  <div className="absolute bottom-[1.2px] left-[1.2px] z-30">
                    <Image src={bottomLeftColor} alt="bottomLeftColor" />
                  </div>
                  <div className="absolute bottom-[1.2px] right-[1.2px] z-30">
                    <Image src={bottomRightColor} alt="bottomRightColor" />
                  </div>
                </div>
              ) : (
                <div>
                  <div className="absolute top-[1.2px] left-[1.2px]">
                    <Image src={topLeft} alt="topLeft" />
                  </div>
                  <div className="absolute top-[1.2px] right-[1.2px]">
                    <Image src={topRight} alt="topRight" />
                  </div>
                  <div className="absolute bottom-[1.2px] left-[1.2px] z-30">
                    <Image src={bottomLeft} alt="bottomLeft" />
                  </div>
                  <div className="absolute bottom-[1.2px] right-[1.2px] z-30">
                    <Image src={bottomRight} alt="bottomRight" />
                  </div>
                </div>
              )}
            </div>
            <div className="absolute bottom-0 z-20">
              <Image src={character.smImage} alt="character" />
            </div>
            {selectedCharacter === character.id ? (
              <div className="absolute bottom-0 z-10">
                <Image src={bgGlow} alt="bgGlow" />
              </div>
            ) : (
              ""
            )}
          </div>
        ))}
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
