import Image from "next/image";
import Hero from "./components/Hero";
import { useRef } from "react";


export default function Home() {
  const firstSectionRef = useRef<HTMLElement>(null)


  return (
   <div className="flex flex-col min-h-screen">
    
    <Hero nextSectionRef={firstSectionRef} />

    
   </div>
  );
}
