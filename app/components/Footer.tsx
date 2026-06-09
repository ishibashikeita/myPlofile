export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto w-full max-w-6xl px-5 text-center text-sm text-zinc-400 sm:px-8">
        © {new Date().getFullYear()} Portfolio. All rights reserved.
      </div>
    </footer>
  );
}
