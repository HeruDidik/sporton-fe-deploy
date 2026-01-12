import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-dark-alternate">
            <div className="container mx-auto flex justify-between pt-14 pb-24">
                <div className="w-105">
                    <Image
                    src="/images/footerLogo.svg"
                    alt="SportsOn Logo"
                    width={187.61146545410156}
                    height={44} />
                    <p className="text-white mt-8">
                        Engineered for endurance and designed for speed.  Experience gear that moves as fast as you do.
                    </p>
                </div>
               <div className="w-105 grid grid-cols-2 text-white">
                        <div className="flex gap-7 flex-col">
                            <Link href="#">Home</Link>
                            <Link href="#">Categories</Link>
                            <Link href="#">Explore Products</Link>
                            <Link href="#">About Us</Link>
                        </div>
                        <div className="flex gap-7 flex-col">
                            <Link href="#">Instagram</Link>
                            <Link href="#">Facebook</Link>
                            <Link href="#">TikTok</Link>
                            <Link href="#">YouTube</Link>
                        </div>
                    </div>
            </div>
            <div className="border-t border-white/10 container mx-auto" />

            <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between text-sm text-white">
                <p>
                    © {new Date().getFullYear()} SportsOn. All Rights Reserved.
                </p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <Link href="#" className="hover:text-white">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white">Terms Conditions</Link>
                </div>
            </div>
        </footer>
    )
};


export default Footer;