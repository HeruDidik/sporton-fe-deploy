import Button from "../ui/button";
import { FaForward } from "react-icons/fa";
import { FaRegCirclePlay } from "react-icons/fa6";
import Image from "next/image";

const HeroSection = () => {
    return(
        <section id="hero-section" className="container mx-auto h-screen flex">
            <div className="relative self-center">
                <Image src="/images/basketball_sport.svg" width={432} height={423} alt="image basketball" className="absolute -top-20 left-0"/>
                <div className="relative ml-40 w-full">
                    <div className="text-primary italic">Friday Sale, 50%
                    </div>
                    <h1 className="font-extrabold text-[95px] italic bg-linear-to-b leading-tight from-black to-[#979797D1] bg-clip-text text-transparent">WEAR YOUR<br/>TOP-QUALITY<br/>SPORTSWEAR
                    </h1>
                    <p className="w-1/2 mt-10 leading-loose">Engineered for endurance and designed for speed. Experience gear that moves as fast as you do. Premium fabrics. Unmatched comfort. Limitless motion.
                    </p>
                    <div className="flex gap-5 mt-14    ">
                        <Button variant="primary" size="normal">
                            Explore More<FaForward/>
                        </Button>
                        <Button variant="ghost">
                            Watch Video<FaRegCirclePlay />
                        </Button>
                    </div>
                </div>
                <Image src="/images/img-hero.png" width={700} height={950} alt="image sporton hero" className="absolute -right-5 top-1/2 -translate-y-1/2"/>
                <Image src="/images/img-ornament-hero.svg" width={420} height={420} alt="image ornament hero" className="absolute -right-150 top-1/3 -translate-y-1/2"/>
            </div>
        </section>
    );
};

export default HeroSection;