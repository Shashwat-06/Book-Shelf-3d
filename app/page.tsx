"use client";

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Center, Environment, Html, OrbitControls, useProgress } from "@react-three/drei";
import Bookshelf from "@/components/Bookshelf";
import ConfigPanel from "@/components/ConfigPanel";
import type { FinishKey } from "@/lib/options";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-zinc-900 shadow">
        Loading {progress.toFixed(0)}%
      </div>
    </Html>
  );
}

export default function Home() {
  const [finish, setFinish] = useState<FinishKey>("original");
  const [covers, setCovers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const reset = () => {
    setFinish("original");
    setCovers({});
    setSelected(null);
  };

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-linear-to-b from-stone-100 to-stone-300 text-zinc-900">
      <p className="absolute top-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white px-4 py-2 text-xs font-medium whitespace-nowrap text-zinc-700 shadow md:left-6 md:translate-x-0">
        Drag to rotate · Scroll to zoom · Click a book
      </p>

      <ConfigPanel
        finish={finish}
        onFinishChange={setFinish}
        selected={selected}
        coverColor={selected ? (covers[selected] ?? "#ffffff") : "#ffffff"}
        onCoverChange={(hex) => {
          if (selected) setCovers((prev) => ({ ...prev, [selected]: hex }));
        }}
        onReset={reset}
      />

      <Canvas
        dpr={[1, 2]}
        camera={{ position: [8, 0, 0], fov: 45 }}
        onPointerMissed={() => setSelected(null)}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[2, 4, 2]} intensity={1.5} />
        <Environment preset="city" />

        <Suspense fallback={<Loader />}>
          <Center>
            <Bookshelf finish={finish} covers={covers} selected={selected} onSelect={setSelected} />
          </Center>
        </Suspense>

        <OrbitControls enablePan={false} minDistance={2} maxDistance={20} />
      </Canvas>
    </main>
  );
}
