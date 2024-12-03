import bscIcon from "../../assets/character-select/bsc.svg";
import ethIcon from "../../assets/character-select/eth.svg";
import solIcon from "../../assets/character-select/sol.svg";
import tonIcon from "../../assets/character-select/ton.svg";

export const leaderboardTabs = [
  { path: "/leaderboard", label: "Summery" },
  { path: "/global", label: "Global" },
  { path: "/leaderboard-ton", label: "Ton", icon: tonIcon },
  { path: "/leaderboard-sol", label: "Sol", icon: solIcon },
  { path: "/leaderboard-eth", label: "Eth", icon: ethIcon },
  { path: "/leaderboard-bsc", label: "Bsc", icon: bscIcon },
];
