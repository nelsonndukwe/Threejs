"use client";

import { Canvas } from "@react-three/fiber";
import BoxMesh from "../components/Experince";
import Interface from "../components/interface";
import { CharacterAnimationProvider } from "../context/dancing-context";

const DancingCharacter = () => {
  return (
    <CharacterAnimationProvider>
      <div className="h-screen">
      <Canvas camera={{ position: [-1, 0.8, 3], fov: 50 }} shadows>
        <BoxMesh />
      </Canvas>
      </div>
      <Interface />
    </CharacterAnimationProvider>
  );
};

export default DancingCharacter;
