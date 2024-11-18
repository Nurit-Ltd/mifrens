import Image from "next/image";
import characterOne from "../../../assets/character-select/characters-one.svg";
import light from "../../../assets/character-select/light.svg";
import slabShadow from "../../../assets/character-select/slab-shadow.svg";
import slab from "../../../assets/character-select/slab.svg";
import frameDots from "../../../assets/dots-frame.svg";

const TonPage = () => {
  return (
    <div className="relative w-full h-full border border-green-600">
      <div className="w-[348px] h-[302px] border border-red-500 relative">
        <div className="w-[188px] h-[29px] px-2 story-shapes flex items-center justify-center relative">
          <h4 className="text-xs font-medium tracking-[6%] text-center text-white">
            SIR M’FREN
          </h4>
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Image src={frameDots} alt="frameDots" className="w-full h-full" />
          </div>
        </div>
        <div className="absolute bottom-0 top-[18px] left-1/2 transform -translate-x-1/2 z-30">
          <Image src={characterOne} alt="characterOne" />
        </div>
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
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
        <div className="absolute bottom-0 left-0 right-0 top-0">
          <Image src={light} alt="light" />
        </div>
      </div>

      <div className="absolute top-9 left-5 flex gap-3">
        <button>apple</button>
        <button>orange</button>
      </div>
    </div>
  );
};

export default TonPage;
