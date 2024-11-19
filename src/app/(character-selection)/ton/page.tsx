import CharacterSelectionTemplate from "@/app/components/screen/CharacterSelection/CharacterSelectionTemplate";
import { characters } from "@/app/data/TonAllData";

const TonPage = () => {
  return (
    <CharacterSelectionTemplate
      characters={characters}
      initialSelectedCharacter={characters[0]?.id}
    />
  );
};

export default TonPage;
