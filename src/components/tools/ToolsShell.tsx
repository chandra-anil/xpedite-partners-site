import { Archivo } from "next/font/google";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

/** Shared page surface and heading face for the tools section. */
export default function ToolsShell({ children }: { children: React.ReactNode }) {
  return <div className={`${archivo.variable} bg-white text-ink`}>{children}</div>;
}
