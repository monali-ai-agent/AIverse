import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import { useRef } from "react";

function LearningStation({
  position,
  color,
  title
}) {

  const stationRef = useRef();

  useFrame(() => {

    if (stationRef.current) {

      stationRef.current.rotation.y += 0.01;

    }

  });

  return (
    <group position={position}>

      <mesh
        ref={stationRef}
        onClick={() =>
          alert(title)
        }
      >
        <boxGeometry args={[1,1,1]} />

        <meshStandardMaterial
          color={color}
        />
      </mesh>

      <Text
        position={[0,1.2,0]}
        fontSize={0.3}
      >
        {title}
      </Text>

    </group>
  );
}function AILearningWorld() {

  return (
    <div style={{ height: "500px" }}>

      <h2>3D AI Learning World 🌍</h2>

      <Canvas camera={{ position:[0,4,8] }}>

  <OrbitControls />

        <ambientLight intensity={1} />

        <pointLight
          position={[10,10,10]}
        />
       <mesh
  rotation={[-Math.PI / 2,0,0]}
  position={[0,-1,0]}
>
  <planeGeometry args={[20,20]} />

  <meshStandardMaterial
    color="lightgray"
  />
</mesh>
       <LearningStation
  position={[-4,0,0]}
  color="green"
  title="AI Basics"
/>

<LearningStation
  position={[-1,0,0]}
  color="orange"
  title="Machine Learning"
/>

<LearningStation
  position={[2,0,0]}
  color="red"
  title="Deep Learning"
/>

<LearningStation
  position={[-2,0,3]}
  color="blue"
  title="Computer Vision"
/>

<LearningStation
  position={[2,0,3]}
  color="purple"
  title="NLP"
/>

      </Canvas>

    </div>
  );
}

export default AILearningWorld;