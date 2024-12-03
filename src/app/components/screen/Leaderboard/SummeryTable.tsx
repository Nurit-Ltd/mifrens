const SummeryTable = () => {
  return (
    <div className="my-2">
      {/* header */}
      <div className="py-1 px-4 flex items-center justify-between gap-2.5 w-full bg-[#0E1E3E]/[80%] backdrop-blur-[16.7px]">
        <div className="w-[24px] text-[10px] text-[#677185]">S/N</div>
        <div className="w-[125.5px] text-[10px] text-[#677185]">Chain</div>
        <div className="w-[133.12px] uppercase text-[#C9D15E] font-semibold text-[8px]">
          Total Wins
        </div>
        <div className="w-[133.12px] uppercase text-[#C9D15E] font-semibold text-[8px]">
          Tournaments Won
        </div>
        <div className="w-[133.12px] uppercase text-[#D92348] font-semibold text-[8px]">
          Total Loss
        </div>
        <div className="w-[133.12px] text-[10px] text-[#677185]">Points</div>
      </div>
    </div>
  );
};

export default SummeryTable;
