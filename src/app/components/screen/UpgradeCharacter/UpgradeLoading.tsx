import Image from "next/image";
import frameTitle from "../../../../assets/upgrade-character/frame-title.svg";

const UpgradeLoading = () => {
  return (
    <div>
      <div className="flex items-center justify-center mt-3">
        <div className="w-[394px] flex flex-col items-center justify-center">
          <Image src={frameTitle} alt="frameTitle" />
          <h2 className="text-[37.86px] text-white tracking-[2%] font-medium">
            Upgrading
          </h2>
        </div>
      </div>
    </div>
  );
};

export default UpgradeLoading;
