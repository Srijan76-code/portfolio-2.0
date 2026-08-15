import { Metadata } from "next";
import DevinLog from "./DevinLog";

export const metadata: Metadata = {
  title: "DEVIN | Live Engineering Log",
  description: "Architecture, process, and live exploration of an AI engineering workspace.",
};

export default function DevinPage() {
  return <DevinLog />;
}
