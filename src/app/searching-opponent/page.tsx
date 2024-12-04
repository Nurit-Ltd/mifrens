import Image from "next/image";
import cardBgBlur from "../../assets/searching-opp/card-bg-blur.svg";
import character from "../../assets/searching-opp/character.png";

const SearchingOpponentPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/searching-opponent-bg.svg')] bg-[#081626] text-white overflow-hidden relative">
        <div className=" absolute  left-[65px] top-0 bottom-0">
          <div className="w-[240px] h-[375px] relative">
            <div className="pt-[60px] px-8 pb-10">
              <div className="w-[174px] h-[181px] rounded border-[.5px] border-white/[12%] bg-[#293557]/[20%] backdrop-blur overflow-hidden relative z-20 flex items-center justify-center">
                <div className="w-[149px]">
                  <Image src={character} alt="character" />
                </div>
                <div className=" absolute bottom-0 w-[173px] h-[46px] bg-[#1E2A4C] backdrop-blur rounded-bl rounded-br"></div>
              </div>
            </div>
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
