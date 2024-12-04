"use client";
import { useState } from "react";
import ReferralsTabs from "../components/screen/Community/ReferralsTabs";
import SocialTaskTabs from "../components/screen/Community/SocialTaskTabs";
import CommonNav from "../components/shared/Navbar/CommonNav";
interface TabProps {
  label: string;
  component: JSX.Element;
}
const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState<string>("referrals");
  const tabs: TabProps[] = [
    { label: "referrals", component: <ReferralsTabs /> },
    { label: "social", component: <SocialTaskTabs /> },
  ];
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-screen lg:w-full overflow-x-hidden">
      <div className="w-screen lg:w-[812px] h-screen lg:h-[375px] bg-[url('/community-bg.svg')] bg-[#081626] text-white overflow-hidden">
        <CommonNav navTitle="COMMUNITY" backLink="/home" />
        <div className="w-full max-w-md mx-auto p-4">
          {/* Tab Buttons */}
          <div className="flex justify-between border-b">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === tab.label
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-4">
            {tabs.map(
              (tab) =>
                activeTab === tab.label && (
                  <div key={tab.label} className="animate-fade-in">
                    {tab.component}
                  </div>
                )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
