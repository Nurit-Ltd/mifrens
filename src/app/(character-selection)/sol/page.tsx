import CharacterSelectionTemplate from "@/app/components/screen/CharacterSelection/CharacterSelectionTemplate";
import { solCharacters } from "@/app/data/solAllData";

const SolPage = () => {
  return (
    <CharacterSelectionTemplate
      characters={solCharacters}
      initialSelectedCharacter={solCharacters[0]?.id}
      nextRoute="./homesol"
    />
  );
};

export default SolPage;
