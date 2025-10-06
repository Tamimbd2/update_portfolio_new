
import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
// @ts-ignore
import * as random from 'maath/random/dist/maath-random.esm';
import { Points as PointsType } from 'three';


const Stars: React.FC = () => {
  const ref = useRef<PointsType>(null!);
  const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.2 }));

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    // FIX: Removed the <group> wrapper as it was causing a JSX error.
    // The rotation prop was moved to the <Points> component.
    <Points ref={ref} positions={sphere} stride={3} frustumCulled rotation={[0, 0, Math.PI / 4]}>
      <PointMaterial
        transparent
        color="#CE93D8"
        size={0.003}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  );
};

export default Stars;
