"use client";
import CharacterButton from "@/app/components/shared/Button/CharacterButton";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import characterOne from "../../../assets/character-select/characters-one.svg";
import characterSmOne from "../../../assets/character-select/characters-sm-one.svg";
import characterSmTwo from "../../../assets/character-select/characters-sm-two.svg";
import characterTwo from "../../../assets/character-select/characters-two.svg";
import gunOne from "../../../assets/character-select/gun-one.svg";
import light from "../../../assets/character-select/light.svg";
import slabShadow from "../../../assets/character-select/slab-shadow.svg";
import slab from "../../../assets/character-select/slab.svg";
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
      {/* character Button */}
      <div className="absolute top-[77px] left-[103px] w-[150px] h-[180px] border-[.66px] border-white/[30%] rounded-[2.65px] px-3 py-2.5 bg-[#293557]/[30%] blur-select-char-main-button flex gap-[10.8px]">
        {characters.map((character) => (
          <CharacterButton
            key={character.id}
            character={character}
            selectedCharacter={selectedCharacter}
            onClick={setSelectedCharacter}
          />
        ))}
      </div>

      <div className="absolute top-[83px] right-6 z-30">
        <div className="w-[228px] p-3 rounded border border-white/[30%] coin-nav bg-[#293557]/[30%] space-y-2.5 relative">
          <h4 className="text-xs text-[#E7E9EC]">
            Shoots enemies with his gun
          </h4>
          <div className="space-y-[2px]">
            <h5 className="text-[8px] text-[#C5C9D1] tracking-[-1%] uppercase">
              TRAITS
            </h5>
            <div className="grid grid-cols-2  gap-2.5">
              <div className="flex items-center gap-1">
                <div className="w-[6px] h-[6px] rounded-full bg-[#E1892B]"></div>
                <h4 className="text-xs text-[#E7E9EC]">Charismatic</h4>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-[6px] h-[6px] rounded-full bg-[#E1892B]"></div>
                <h4 className="text-xs text-[#E7E9EC]">Visionary</h4>
              </div>
            </div>
          </div>
          <div className="p-2 rounded-md coin-nav gun-div flex flex-col gap-1 items-center justify-center">
            <h5 className="text-[8px] text-[#C5C9D1] tracking-[-1%] uppercase">
              WEAPON
            </h5>
            <Image src={gunOne} alt="gunOne" />
            <h5 className="text-[8px] bg-text-gradient bg-clip-text text-transparent font-semibold tracking-[5%] uppercase">
              ENFORCER GUN
            </h5>
          </div>
          <div className=" absolute top-0 left-0">inFo</div>
        </div>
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
