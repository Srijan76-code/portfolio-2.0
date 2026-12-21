import { Metadata } from "next";
import ReachLog from "./ReachLog";

export const metadata: Metadata = {
  title: "Reach AI | Engineering Log",
  description:
    "How Reach AI was built: why it exists, how it was rebuilt twice, and the decisions behind it.",
};

export default function ReachPage() {
  return <ReachLog />;
}
