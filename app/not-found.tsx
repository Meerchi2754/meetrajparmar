import type { Metadata } from "next";
import Link from "next/link";
import PixelPeek from "@/components/ui/PixelPeek";

export const metadata: Metadata = {
  title: "Page not found | Meetraj Parmar",
};

export default function NotFound() {
  return (
    <main className="not-found">
      <h1 className="not-found-code">404</h1>
      <p className="not-found-text">This page got lost in the snow.</p>
      <Link href="/" className="pixel-btn">
        Back to my desk
      </Link>
      <div className="not-found-desk">
        <PixelPeek className="not-found-me" />
      </div>
    </main>
  );
}
