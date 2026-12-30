import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToolsHub from "@/components/tools/ToolsHub";

export const metadata = {
  title: "Delivery System Tools | Xpedite Partners",
  description:
    "Fourteen tools that show what your delivery system needs and what to do first, whether you are setting one up or turning one around.",
  openGraph: {
    title: "Delivery System Tools | Xpedite Partners",
    description:
      "Fourteen tools that show what your delivery system needs and what to do first.",
    url: "https://xpeditepartners.com.au/frameworks",
  },
  alternates: {
    canonical: "/frameworks",
  },
};

export default function FrameworksPage() {
  return (
    <>
      <Header />
      <main>
        <ToolsHub />
      </main>
      <Footer />
    </>
  );
}
