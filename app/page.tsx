import Header from "@/components/Header";
import Feed from "@/components/Feed";
import BgmPlayer from "@/components/BgmPlayer";
import BgmToggle from "@/components/BgmToggle";

export default function Home() {
  return (
    <main
      className="min-h-screen"
      style={{
        background: "#0d0a05",
        fontFamily: "var(--font-noto-serif-jp), 'Georgia', 'Times New Roman', serif",
      }}
    >
      <Header />
      <Feed />
      <BgmPlayer />
      <BgmToggle />
    </main>
  );
}
