import Link from "next/link";

export default function Home() {
  return (
    <div
      className="flex flex-col
    justify-center 
    items-center
    bg-purple-400"
    >
      <Link href="/contact">Go to Contact</Link>
      <Link href="/about">Go to About</Link>
    </div>
  );
}
