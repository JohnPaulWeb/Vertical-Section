import Image from "next/image"
import Scroll from "./Scroll"


interface HeroProps {
    nextSectionRef: React.RefObject<HTMLElement>
}

const Hero: React.FC<HeroProps> = ({ nextSectionRef }) => {
    return (
        <section className="h-screen flex flex-col justify-center items-center relative">
            <div className="absolute inset-0 z-0" style={{  backgroundImage: "", backgroundSize: "auto",
                 backgroundRepeat: "repeat", backgroundPosition: "top right",
            }}/>

            <div className="absolute inset-0 bg-secondary/40 z-0" />
            <div className="relative z-10 text-secondary-foreground text-center w-full max-w-4xl mx-auto px-4">

                <div className="mb-8">
                    <Image src="" alt="Logo" width={120} height={120} className="mx-auto mb-12" priority />
                </div>

                <h1 className="text-6xl font-bold mb-8 text-center">BANKAI</h1>
                <div className="text-center">
                    <p className="mb-2">Ayanokoji</p>
                    <p className="mb-2">Kiyotaka</p>    
                    <p className="mb-2">The Ultimate</p>
                    <p>Zed</p>
                </div>
            </div>
            <Scroll targetRef={nextSectionRef} />
            
        </section>
    )
}

export default Hero