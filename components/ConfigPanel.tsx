import { COVER_COLORS, FINISHES, formatTitle, type FinishKey } from "@/lib/options";

type Props = {
  finish: FinishKey;
  onFinishChange: (key: FinishKey) => void;
  selected: string | null;
  coverColor: string;
  onCoverChange: (hex: string) => void;
  onReset: () => void;
};

export default function ConfigPanel({
  finish,
  onFinishChange,
  selected,
  coverColor,
  onCoverChange,
  onReset,
}: Props) {
  return (
    <aside className="absolute inset-x-3 bottom-3 z-10 max-h-[45dvh] overflow-y-auto rounded-3xl bg-white p-5 text-zinc-900 shadow-xl md:inset-x-auto md:top-6 md:right-6 md:bottom-auto md:max-h-[calc(100dvh-3rem)] md:w-80">
      <header className="mb-5">
        <p className="text-sm text-zinc-500">Configurator</p>
        <h1 className="text-2xl font-bold">Bookshelf</h1>
      </header>

      <section className="mb-6">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold">Shelf finish</h2>
          <span className="text-sm text-zinc-500">{FINISHES[finish].label}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(FINISHES) as FinishKey[]).map((key) => {
            const active = key === finish;
            return (
              <button
                key={key}
                onClick={() => onFinishChange(key)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm font-medium transition-colors ${
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400"
                }`}
              >
                <span
                  className="size-5 shrink-0 rounded-full border border-zinc-300"
                  style={{ background: FINISHES[key].swatch }}
                />
                {FINISHES[key].label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mb-6">
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h2 className="shrink-0 text-sm font-semibold">Book cover</h2>
          {selected && <span className="truncate text-sm text-zinc-500">{formatTitle(selected)}</span>}
        </div>

        {selected ? (
          <div className="flex flex-wrap gap-3">
            {COVER_COLORS.map(({ name, hex }) => (
              <button
                key={hex}
                title={name}
                aria-label={`${name} cover`}
                onClick={() => onCoverChange(hex)}
                className={`size-9 rounded-full border border-zinc-300 transition-transform ${
                  coverColor === hex ? "ring-2 ring-zinc-900 ring-offset-2" : "hover:scale-110"
                }`}
                style={{ background: hex }}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-stone-100 px-3 py-3 text-sm text-zinc-600">
            Click any book on the shelf to change its cover.
          </p>
        )}
      </section>

      <button
        onClick={onReset}
        className="mb-5 w-full rounded-xl border border-zinc-300 bg-white py-2.5 text-sm font-medium text-zinc-800 hover:bg-stone-100"
      >
        Reset to original
      </button>

      <footer className="border-t border-zinc-200 pt-4 text-sm">
        <p className="font-semibold">3D model by Shashwat</p>
        <p className="mt-1 text-zinc-600">
          Modelled and textured in Blender. Built with Three.js and React Three Fiber.
        </p>
        <a
          href="https://www.shashwatdev.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-medium underline underline-offset-2"
        >
          shashwatdev.com
        </a>
      </footer>
    </aside>
  );
}
