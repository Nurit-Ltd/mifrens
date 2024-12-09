import solBig1 from "../../assets/character-select/sol/sol-big-1.png";
import solBig3 from "../../assets/character-select/sol/sol-big-3.png";
import solGun1 from "../../assets/character-select/sol/sol-gun-1.svg";
import solGun3 from "../../assets/character-select/sol/sol-gun-3.png";
import solSm1 from "../../assets/character-select/sol/sol-sm-1.svg";
import solSm3 from "../../assets/character-select/sol/sol-sm-3.png";

export const solCharacters = [
  {
    id: "characterThree",
    name: "BONK",
    image: solBig3,
    smImage: solSm3,
    info: "Rapid hits within bonk stick",
    traits: ["Energetic", "hyperactive"],
    weapon: {
      name: "BONK STICK",
      image: solGun3,
    },
  },
  {
    id: "characterOne",
    name: "WIF",
    image: solBig1,
    smImage: solSm1,
    info: "Stabs opponent furiously",
    traits: ["Cunning", "Strategic"],
    weapon: {
      name: "TWO PEN KNIVES",
      image: solGun1,
    },
  },
];
