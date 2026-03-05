import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CoffeeCup3D = () => {
    const groupRef = useRef();
    const steamRef = useRef();

    const particleCount = 60;

    const positions = useMemo(() => {
        const pos = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 0.8;
            pos[i * 3 + 1] = Math.random() * 2.5;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
        }
        return pos;
    }, []);

    const colors = useMemo(() => {
        const col = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 1;
        }
        return col;
    }, []);

    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.2;
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1 - 0.5;
        }

        if (steamRef.current) {
            const pos = steamRef.current.geometry.attributes.position.array;
            const col = steamRef.current.geometry.attributes.color.array;

            for (let i = 0; i < particleCount; i++) {
                pos[i * 3 + 1] += delta * 0.6;
                pos[i * 3] += Math.sin(state.clock.elapsedTime * 2 + i) * delta * 0.2;

                const life = 1.0 - pos[i * 3 + 1] / 2.5;
                const brightness = Math.max(0, life * 0.6);
                col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = brightness;

                if (pos[i * 3 + 1] > 2.5) {
                    pos[i * 3 + 1] = 0;
                    pos[i * 3] = (Math.random() - 0.5) * 0.8;
                    pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
                }
            }
            steamRef.current.geometry.attributes.position.needsUpdate = true;
            steamRef.current.geometry.attributes.color.needsUpdate = true;
        }
    });

    return (
        <group ref={groupRef} position={[0, -0.5, 0]}>
            {/* Saucer */}
            <mesh position={[0, -0.1, 0]}>
                <cylinderGeometry args={[1.2, 0.8, 0.1, 32]} />
                <meshStandardMaterial color="#8b5e3c" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Cup Body */}
            <mesh position={[0, 0.6, 0]}>
                <cylinderGeometry args={[0.9, 0.7, 1.2, 32]} />
                <meshStandardMaterial color="#8b5e3c" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Coffee Surface */}
            <mesh position={[0, 1.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.85, 32]} />
                <meshStandardMaterial color="#3e2723" roughness={0.8} />
            </mesh>

            {/* Handle */}
            <mesh position={[0.85, 0.6, 0]} rotation={[0, 0, -Math.PI / 8]}>
                <torusGeometry args={[0.35, 0.12, 16, 32, Math.PI]} />
                <meshStandardMaterial color="#8b5e3c" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Steam Particles */}
            <points ref={steamRef} position={[0, 1.2, 0]}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
                    <bufferAttribute attach="attributes-color" count={particleCount} array={colors} itemSize={3} />
                </bufferGeometry>
                <pointsMaterial
                    size={0.15}
                    vertexColors
                    transparent
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </points>

            {/* Lighting */}
            <pointLight position={[0, -1, 0]} color="#d4a853" intensity={2} distance={5} />
            <spotLight position={[2, 3, 2]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" castShadow />
            <ambientLight intensity={0.4} />
        </group>
    );
};

export default CoffeeCup3D;
