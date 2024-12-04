import Image from "next/image";
import coinRef from "../../../../assets/community/coinRef.png";

const ReferralsTabs = () => {
  return (
    <div className="my-3 w-full h-[267px] flex gap-3">
      <div className="w-[219px] h-full border-[.5px] referrals-link border-white/[10%] backdrop-blur rounded p-[13px]">
        <h4 className="text-xs font-medium text-white text-center">
          Referral Links
        </h4>
        <div className="mt-2 px-[14px] py-2.5 border-[.5px] border-white/[10%] bg-[#293557]/[20%] backdrop-blur rounded space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] text-[#C5C9D1]">My referrals</h4>
            <p className="text-[11px] text-[#E7E9EC]">3</p>
          </div>
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] text-[#C5C9D1]">Referral rewards</h4>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3">
                <Image src={coinRef} alt="coinRef" />
              </div>
              <p className="text-xs text-white">300</p>
            </div>
          </div>
        </div>
        <div className="mt-4"></div>
      </div>
      <div className="w-[533px] h-full border"></div>
    </div>
  );
};

export default ReferralsTabs;
