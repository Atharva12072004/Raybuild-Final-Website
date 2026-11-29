import TopBar from "@/components/global/TopBar";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import FloatingActions from "@/components/global/FloatingActions";
import LeadPopup from "@/components/forms/LeadPopup";

export default function DivisionLayout({
  active,
  children,
}: {
  active: "solar" | "construction";
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar active={active} />
      <Header active={active} />
      <main className="flex-1">{children}</main>
      <FloatingActions />
      <LeadPopup division={active} />
      <Footer active={active} />
    </div>
  );
}
