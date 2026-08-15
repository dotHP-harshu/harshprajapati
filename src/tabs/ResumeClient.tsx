"use client";

import dynamic from "next/dynamic";

const ResumeTab = dynamic(() => import("@/tabs/ResumeTab"), { ssr: false });

export default function ResumeClient() {
  return <ResumeTab />;
}
