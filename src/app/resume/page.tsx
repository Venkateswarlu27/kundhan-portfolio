import type { Metadata } from "next";
import { ResumePage } from "./ResumePage";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download Kundhan's resume — Senior Data Science Engineer, 5 YOE.",
};

export default function Resume() {
  return <ResumePage />;
}
