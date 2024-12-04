import Image from "next/image";
import cardBgBlur from "../../assets/searching-opp/card-bg-blur.svg";
import CharacterPart from "../components/screen/SearchingOpp/CharacterPart";

const SearchingOpponentPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/searching-opponent-bg.svg')] bg-[#081626] text-white overflow-hidden relative">
        <div className="absolute  left-[65px] top-0 bottom-0">
          <div className="w-[240px] h-[375px] border  relative">
            <CharacterPart />
            <div className="absolute inset-0 z-10">
              <Image src={cardBgBlur} alt="cardBgBlur" className="h-[375px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchingOpponentPage;
