"use client";

import { Suspense, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Center,
  Html,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL = "/bookshelf.glb";

// ---------- Loading screen ----------
function Loader() {
  const { progress } = useProgress();
  return <Html center>{progress.toFixed(0)}% loaded</Html>;
}

// ---------- Bookshelf ----------
function Bookshelf() {
  const { scene } = useGLTF(MODEL);
  const [hovered, setHovered] = useState<THREE.Object3D | null>(null);

  // find every book once (book = parent of cover + pages)
  const books = useMemo(() => {
    const set = new Set<THREE.Object3D>();
    scene.traverse((obj) => {
      if (
        (obj as THREE.Mesh).isMesh &&
        obj.name !== "Shelf" &&
        obj.parent &&
        obj.parent !== scene
      ) {
        set.add(obj.parent);
      }
    });
    set.forEach((b) => (b.userData.startY = b.position.y)); // remember start height
    return [...set];
  }, [scene]);

  // every frame: lift hovered book, lower the rest
  useFrame(() => {
    books.forEach((b) => {
      const target =
        b === hovered ? b.userData.startY + 0.1 : b.userData.startY;
      b.position.y = THREE.MathUtils.lerp(b.position.y, target, 0.15);
    });
  });

  return (
    <primitive
      object={scene}
      onPointerOver={(e) => {
        e.stopPropagation();
        const book = e.object.parent;
        if (book && books.includes(book)) {
          setHovered(book);
          document.body.style.cursor = "pointer";
        }
      }}
      onPointerOut={() => {
        setHovered(null);
        document.body.style.cursor = "auto";
      }}
    />
  );
}

// ---------- Page ----------
export default function Home() {
  return (
    <main className="h-screen w-full bg-zinc-100">
      <Canvas camera={{ position: [8, 0, 0], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[2, 4, 2]} intensity={1.5} />
        <Environment preset="city" />

        <Suspense fallback={<Loader />}>
          <Center>
            <Bookshelf />
          </Center>
        </Suspense>

        <OrbitControls enablePan={false} minDistance={0.2} maxDistance={100} />
      </Canvas>
    </main>
  );
}

useGLTF.preload(MODEL);
