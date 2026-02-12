import Logo from "./Logo";

export default function Header() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-3.5 pb-5 pointer-events-none"
      style={{
        background:
          "linear-gradient(to bottom, rgba(13,10,5,0.85) 0%, rgba(13,10,5,0.4) 55%, transparent 100%)",
      }}
    >
      <a
        href="/"
        className="pointer-events-auto active:scale-95 transition-transform"
        aria-label="トップに戻る"
      >
        <Logo />
      </a>
    </div>
  );
}
