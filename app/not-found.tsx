import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/global/Header";
import TopBar from "@/components/global/TopBar";

export default function NotFound() {
  return (
    <>
      <TopBar active="group" />
      <Header />
      <section className="section bg-[#F8FAFC]">
        <div className="container max-w-xl text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-amber-700">404</span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
            Page not found
          </h1>
          <p className="prose mt-4">
            The page you requested does not exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link className="btn btn-primary" href="/">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Return to Raybuild</span>
            </Link>
            <Link className="btn btn-secondary" href="/solar">
              Raybuild Solar
            </Link>
            <Link className="btn btn-secondary" href="/construction">
              Raybuild Construction
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
