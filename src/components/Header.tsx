export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <strong className="text-xl font-bold tracking-tight">
          VENDoRA
        </strong>

        <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white">
          Sign in
        </button>
      </div>
    </header>
  );
}