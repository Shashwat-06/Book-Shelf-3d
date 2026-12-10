"use client";
/* eslint-disable react-hooks/immutability -- three.js scene objects are mutated imperatively by design */

import { useEffect, useMemo, useState } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useCursor, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { FINISHES, type FinishKey } from "@/lib/options";

const MODEL_URL = "/bookshelf.glb";
const LIFT = 0.1;

type Book = { root: THREE.Object3D; cover?: THREE.Mesh };

type Props = {
  finish: FinishKey;
  covers: Record<string, string>;
  selected: string | null;
  onSelect: (name: string) => void;
};

export default function Bookshelf({ finish, covers, selected, onSelect }: Props) {
  const { scene } = useGLTF(MODEL_URL);
  const [hovered, setHovered] = useState<string | null>(null);
  useCursor(hovered !== null);

  const { shelf, books, bookNames } = useMemo(() => {
    const byName = new Map<string, Book>();

    scene.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || obj.name === "Shelf") return;

      const root = obj.parent;
      if (!root || root === scene) return;

      root.userData.baseY ??= root.position.y;
      const book = byName.get(root.name) ?? { root };

      // each book is a cover mesh + a shared "pages" mesh
      const material = obj.material as THREE.MeshStandardMaterial;
      if (material.name !== "pages") {
        if (!obj.userData.ownMaterial) {
          obj.material = material.clone();
          obj.userData.ownMaterial = true;
        }
        book.cover = obj;
      }

      byName.set(root.name, book);
    });

    const shelf = scene.getObjectByName("Shelf") as THREE.Mesh;
    const material = shelf.material as THREE.MeshStandardMaterial;
    material.userData.original ??= {
      map: material.map,
      roughness: material.roughness,
      metalness: material.metalness,
    };

    return { shelf, books: [...byName.values()], bookNames: new Set(byName.keys()) };
  }, [scene]);

  useEffect(() => {
    const material = shelf.material as THREE.MeshStandardMaterial;
    const { original } = material.userData;
    const f = FINISHES[finish];

    material.color.set(f.color);
    material.map = f.keepTexture ? original.map : null;
    material.roughness = f.roughness ?? original.roughness;
    material.metalness = f.metalness ?? original.metalness;
    material.needsUpdate = true;
  }, [finish, shelf]);

  useEffect(() => {
    for (const { root, cover } of books) {
      if (!cover) continue;
      (cover.material as THREE.MeshStandardMaterial).color.set(covers[root.name] ?? "#ffffff");
    }
  }, [covers, books]);

  useFrame((_, delta) => {
    for (const { root } of books) {
      const lifted = root.name === hovered || root.name === selected;
      const target = root.userData.baseY + (lifted ? LIFT : 0);
      root.position.y = THREE.MathUtils.damp(root.position.y, target, 10, delta);
    }
  });

  const bookName = (obj: THREE.Object3D) => {
    const name = obj.parent?.name;
    return name && bookNames.has(name) ? name : null;
  };

  return (
    <primitive
      object={scene}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(bookName(e.object));
      }}
      onPointerOut={() => setHovered(null)}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.delta > 5) return; // ignore drags from orbiting
        const name = bookName(e.object);
        if (name) onSelect(name);
      }}
    />
  );
}

useGLTF.preload(MODEL_URL);
