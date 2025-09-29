import { createContext, useContext, useState } from "react";

interface Props {
  children: React.ReactNode;
}

const characterAnimationContext = createContext<{
    animationsIndex: number;
    setAnimationsIndex: React.Dispatch<React.SetStateAction<number>>;
    animations: never[];
    setAnimations: React.Dispatch<React.SetStateAction<never[]>>;
}>({});

export const CharacterAnimationProvider = ({ children }: Props) => {
  const [animationsIndex, setAnimationsIndex] = useState(0);
  const [animations, setAnimations] = useState([]);
  return (
    <characterAnimationContext.Provider
      value={{
        animationsIndex,
        setAnimationsIndex,
        animations,
        setAnimations,
      }}
    >
      {children}
    </characterAnimationContext.Provider>
  );
};

export const useCharacterAnimation = () => {
  return useContext(characterAnimationContext);
};
