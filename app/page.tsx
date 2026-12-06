import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6 text-white">
  <h1 className="text-3xl font-bold tracking-widest">
    URL SHORTENER
  </h1>

  <div className="flex gap-2 w-full max-w-md px-4">
    <input
      type="text"
      placeholder="Paste URL here"
      className="flex-1 rounded-lg border border-white/20 bg-transparent px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-white"
    />

    <button className=" cursor-pointer rounded-lg bg-white px-5 py-3 font-medium text-black hover:bg-gray-200 transition">
      Shorten
    </button>
  </div>
</div>
  );
}
