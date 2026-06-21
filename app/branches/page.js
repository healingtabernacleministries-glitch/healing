import Link from "next/link";

export default function Branches() {
  return (
    <main>
      <h1>Our Branches</h1>

      <ul>
        <li><Link href="/branches/mubende">Mubende Branch</Link></li>
        <li><Link href="/branches/silonko">Silonko Branch</Link></li>
        <li><Link href="/branches/budaka">Budaka Branch</Link></li>
      </ul>
    </main>
  );
}