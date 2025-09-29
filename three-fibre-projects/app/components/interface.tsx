import { useCharacterAnimation } from "../context/dancing-context";

const Interface = () => {
  const { animations, animationsIndex, setAnimationsIndex } =
    useCharacterAnimation();

  return (
    <div className="absolute top-5 left-5 bg-white p-3 rounded-md shadow-md">
      <ul>
        {animations.map((animation, index) => (
          <li
            key={index}
            onClick={() => setAnimationsIndex(index)}
            className={
              index === animationsIndex
                ? "text-blue-500 cursor-pointer"
                : "cursor-pointer"
            }
          >
            {animation}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Interface;
