import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useState } from "react";
import * as THREE from "three";

// NEURON COMPONENT
function Neuron({ position, color, info, setInfo }) {
const meshRef = useRef();
const [hovered, setHovered] = useState(false);

useFrame((state) => {
if (!meshRef.current) return;

const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.04;

meshRef.current.scale.setScalar(
  hovered ? 1.3 : 1 + pulse
);

});

return (
<mesh
ref={meshRef}
position={position}
onClick={() => setInfo(info)}
onPointerOver={() => setHovered(true)}
onPointerOut={() => setHovered(false)}
>
<sphereGeometry args={[0.18, 32, 32]} />

  <meshStandardMaterial
    color={color}
    emissive={color}
    emissiveIntensity={hovered ? 2 : 0.7}
    roughness={0.25}
    metalness={0.3}
  />
</mesh>

);
}

// CONNECTION WITH MOVING SIGNAL
function Connection({
start,
end,
delay = 0,
color = "#00ffff"
}) {
const signalRef = useRef();

const { midpoint, length, quaternion, startVector, endVector } =
useMemo(() => {
const a = new THREE.Vector3(...start);
const b = new THREE.Vector3(...end);

  const direction = new THREE.Vector3()
    .subVectors(b, a);

  const length = direction.length();

  const quaternion = new THREE.Quaternion()
    .setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize()
    );

  return {
    midpoint: a.clone().add(b).multiplyScalar(0.5),
    length,
    quaternion,
    startVector: a,
    endVector: b
  };
}, [start, end]);

useFrame((state) => {
if (!signalRef.current) return;

const elapsed = state.clock.elapsedTime;

// Control signal movement speed
const speed = 0.65;

const progress =
  ((elapsed * speed + delay) % 1);

const currentPosition = new THREE.Vector3()
  .lerpVectors(
    startVector,
    endVector,
    progress
  );

signalRef.current.position.copy(currentPosition);

});

return (
<group>
{/* Connection wire */}

  <mesh
    position={midpoint}
    quaternion={quaternion}
  >
    <cylinderGeometry
      args={[0.008, 0.008, length, 8]}
    />

    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.5}
      transparent
      opacity={0.55}
    />
  </mesh>

  {/* Moving signal particle */}

  <mesh ref={signalRef}>
    <sphereGeometry args={[0.065, 16, 16]} />

    <meshStandardMaterial
      color="white"
      emissive="#00ffff"
      emissiveIntensity={3}
    />
  </mesh>

</group>

);
}

// NEURAL NETWORK
function NeuralNetwork({ setInfo }) {

const inputLayer = [
[-2.5, 1, 0],
[-2.5, 0, 0],
[-2.5, -1, 0]
];

const hiddenLayer = [
[0, 1.3, 0],
[0, 0, 0],
[0, -1.3, 0]
];

const outputLayer = [
[2.5, 0.6, 0],
[2.5, -0.6, 0]
];

const connections = [];

// INPUT TO HIDDEN CONNECTIONS

inputLayer.forEach((input, i) => {
hiddenLayer.forEach((hidden, j) => {

  connections.push({
    start: input,
    end: hidden,
    delay: (i * 3 + j) * 0.08
  });

});

});

// HIDDEN TO OUTPUT CONNECTIONS

hiddenLayer.forEach((hidden, i) => {
outputLayer.forEach((output, j) => {

  connections.push({
    start: hidden,
    end: output,
    delay: 0.8 + (i * 2 + j) * 0.08
  });

});

});

return (
<group>

  {/* CONNECTIONS */}

  {connections.map((connection, index) => (
    <Connection
      key={index}
      start={connection.start}
      end={connection.end}
      delay={connection.delay}
    />
  ))}

  {/* INPUT LAYER */}

  {inputLayer.map((position, index) => (
    <Neuron
      key={`input-${index}`}
      position={position}
      color="#00ff88"
      info="Input Neuron: Receives input data and passes signals to the hidden layer."
      setInfo={setInfo}
    />
  ))}

  {/* HIDDEN LAYER */}

  {hiddenLayer.map((position, index) => (
    <Neuron
      key={`hidden-${index}`}
      position={position}
      color="#ff9900"
      info="Hidden Neuron: Processes incoming signals using weights, bias and an activation function."
      setInfo={setInfo}
    />
  ))}

  {/* OUTPUT LAYER */}

  {outputLayer.map((position, index) => (
    <Neuron
      key={`output-${index}`}
      position={position}
      color="#ff3366"
      info="Output Neuron: Produces the final prediction based on processed information."
      setInfo={setInfo}
    />
  ))}

</group>

);
}

// MAIN 3D COMPONENT
function NeuralNetwork3D({ setInfo }) {

return (
<div style={{ width: "100%", height: "550px" }}>

  <Canvas
    camera={{
      position: [0, 0, 7],
      fov: 50
    }}
  >

    <color attach="background" args={["#050816"]} />

    {/* LIGHTING */}

    <ambientLight intensity={0.7} />

    <pointLight
      position={[0, 4, 5]}
      intensity={2}
    />

    <pointLight
      position={[-4, 0, 3]}
      color="#00ff88"
      intensity={2}
    />

    <pointLight
      position={[4, 0, 3]}
      color="#ff3366"
      intensity={2}
    />

    {/* NEURAL NETWORK */}

    <NeuralNetwork setInfo={setInfo} />

  </Canvas>

</div>

);
}

export default NeuralNetwork3D;