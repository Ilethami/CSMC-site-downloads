import DownloadButton from './components/dlButton';
import { useState, useEffect, useRef } from 'react';

const categories = [
  { id: "server", label: "Server-sided Mods", file: "/server.txt" },
  { id: "client", label: "Client-sided Mods", file: "/client.txt" },
  { id: "all", label: "All Mods", file: "/all.txt" },
];

async function loadList(file) {
  const res = await fetch(file);
  if (!res.ok) throw new Error(`Failed to load ${file}`);
  const text = await res.text();
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// Window size limits: edit these
const WIN_MIN_W = 200;   // narrowest the user can drag it
const WIN_MAX_W = 360;   // initial auto-fit width cap (before any manual resize)
const WIN_MAX_H = "70vh"; // list scrolls past this height

function DraggableWindow({ title, items, initialPos, zIndex, onClose, onFocus }) {
  const [pos, setPos] = useState(initialPos);
  const [width, setWidth] = useState(null); // null = auto-fit width until resized
  const winRef = useRef(null);
  const drag = useRef(null);
  const resize = useRef(null);

  // --- Dragging (title bar) ---
  const handleDragDown = (e) => {
    onFocus();
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDragMove = (e) => {
    if (!drag.current) return;
    const x = Math.min(Math.max(0, e.clientX - drag.current.dx), window.innerWidth - 120);
    const y = Math.min(Math.max(0, e.clientY - drag.current.dy), window.innerHeight - 40);
    setPos({ x, y });
  };

  const handleDragUp = () => {
    drag.current = null;
  };

  // --- Resizing (right edge, width only) ---
  const handleResizeDown = (e) => {
    e.stopPropagation();
    onFocus();
    resize.current = {
      startX: e.clientX,
      startW: winRef.current.getBoundingClientRect().width,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizeMove = (e) => {
    if (!resize.current) return;
    const { startX, startW } = resize.current;
    const maxW = window.innerWidth - pos.x;
    setWidth(Math.min(Math.max(WIN_MIN_W, startW + (e.clientX - startX)), maxW));
  };

  const handleResizeUp = () => {
    resize.current = null;
  };

  return (
    <div
      ref={winRef}
      onPointerDown={onFocus}
      style={{
        left: pos.x,
        top: pos.y,
        zIndex,
        width: width ?? "max-content",
        minWidth: WIN_MIN_W,
        maxWidth: width ? undefined : WIN_MAX_W,
        height: "auto",
        maxHeight: WIN_MAX_H,
      }}
      className="fixed flex flex-col overflow-hidden rounded-[5px] border border-white/30 bg-white/20 text-gray-900 shadow-2xl backdrop-blur-md"
    >
      {/* Title bar = drag handle */}
      <div
        onPointerDown={handleDragDown}
        onPointerMove={handleDragMove}
        onPointerUp={handleDragUp}
        className="flex shrink-0 cursor-move touch-none select-none items-center justify-between gap-4 bg-[#66628E]/70 px-3 py-2 font-bold text-white"
      >
        <span className="truncate">{title}</span>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
          className="cursor-pointer rounded px-2 py-1 leading-none hover:bg-black/20"
          aria-label={`Close ${title}`}
        >
          ✕
        </button>
      </div>

      {/* Content: height fits this */}
      <div className="min-h-0 overflow-y-auto p-3">
        {items.length === 0 ? (
          <p className="whitespace-nowrap text-gray-700">No mods listed</p>
        ) : (
          <ul className="flex flex-row flex-wrap gap-y-2">
  {items.map((mod, i) => (
    <li
      key={`${mod}-${i}`}
      className="cursor-default whitespace-nowrap font-medium after:mx-3 after:inline-block after:h-4 after:w-[2px] after:translate-y-[3px] after:rounded-full after:bg-[#BD000B] after:content-[''] last:after:hidden"
    >
      {mod}
    </li>
  ))}
</ul>
        )}
      </div>

      {/* Resize handle: strip along the right edge, width only */}
      <div
        onPointerDown={handleResizeDown}
        onPointerMove={handleResizeMove}
        onPointerUp={handleResizeUp}
        className="absolute right-0 top-0 h-full w-2 cursor-ew-resize touch-none select-none hover:bg-white/30"
        aria-label="Resize window width"
      />
    </div>
  );
}

export default function Home() {
  // Order matters: later ids are on top
  const [active, setActive] = useState([]);
  const [mods, setMods] = useState({ server: [], client: [], all: [] });

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      categories.map(async ({ id, file }) => {
        try {
          return [id, await loadList(file)];
        } catch (err) {
          console.error(err);
          return [id, []];
        }
      })
    ).then((entries) => {
      if (!cancelled) setMods(Object.fromEntries(entries));
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const toggle = (id) => {
    setActive((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bringToFront = (id) => {
    setActive((prev) =>
      prev[prev.length - 1] === id ? prev : [...prev.filter((item) => item !== id), id]
    );
  };

  const close = (id) => setActive((prev) => prev.filter((item) => item !== id));

  return (
    <div className="flex flex-col items-center min-w-screen min-h-screen py-2">
      <h1 className="text-4xl font-bold text-center">
        <b>CSMC Mod List</b>
      </h1>

      <div className="flex flex-row flex-wrap gap-4 justify-center items-start my-4">
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => toggle(id)}
            className={`w-64 cursor-pointer px-4 py-2 text-center text-lg font-bold text-white rounded-[5px] shadow-md transition-colors duration-150 active:translate-y-0.5 ${
              active.includes(id)
                ? "bg-[#66628E]"
                : "bg-[#628A8E] hover:brightness-110"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Floating windows */}
      {active.map((id, index) => {
        const { label } = categories.find((c) => c.id === id);
        return (
          <DraggableWindow
            key={id}
            title={label}
            items={mods[id]}
            initialPos={{ x: 80 + index * 40, y: 140 + index * 40 }}
            zIndex={20 + index}
            onFocus={() => bringToFront(id)}
            onClose={() => close(id)}
          />
        );
      })}

      <div className="flex flex-row flex-wrap justify-center gap-6">
        <DownloadButton
          path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/client.zip"
          text="Download Client"
          variant="stone"
        />
        <DownloadButton
          path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/mods.zip"
          text="Download Mods"
          variant="grass"
        />
        <DownloadButton
          path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/server.zip"
          text="Download Server"
          variant="stone"
        />
        <DownloadButton
          path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/CSMC1.zip"
          text="Download Modpack"
          variant="grass"
        />
          <div className="text-sm text-gray-500 mt-4 mx-105 text-justify">
          P.S. Remove Luxium if you want to use Iris, and remove Iris if you want to use Luxium, since they cant go together(Luxium is only for lowend laptops and pcs). Also if you want to download mods only pls download from the Mods button and not the Modpack, client is there for minor client optims and some client sided mods, and if you want to host the server just download both from the server and the mods.
        </div>
      </div>
      
    </div>
  );
}