import Image from "next/image";
import { Inter } from "next/font/google";
import { Appbar } from "@/components/Appbar";
import { VideoGrid } from "@/components/VideoGrid";
import { Sidebar } from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <div>
      <Appbar></Appbar>
      <div className="flex">
        <Sidebar></Sidebar>
        <VideoGrid></VideoGrid>
      </div>
    </div>
  );
}
