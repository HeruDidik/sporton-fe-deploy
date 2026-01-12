"use client";

import Image from "next/image";
import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { FiShoppingBag } from "react-icons/fi";
import CardPopup from "../ui/card-popup";
import { useState } from "react";

const Header = () =>{
    const [isCardPopupOpen, setIsCardPopupOpen] = useState(false);
    return (
        <header>
            <div className="container flex justify-between gap-10 mx-auto py-7">
                <Link href="/landing">
                <Image 
                    src="/images/logo.svg"
                    alt="sporton logo"
                    width={127}
                    height={30}
                />
                </Link>
                <nav className="flex gap-35 font-medium">
                    <Link href="#" className="relative after:content-[''] after:block after:bg-primary after:rounded-full after:h-0.75 after:w-1/2 after:absolute after:left-1/2 after:-translate-x-1/2 after:-translate-y-0.2">Home</Link>
                    <Link href="#">Category</Link>
                    <Link href="#">Explor Products</Link>
                </nav>
                <div className="relative flex gap-10">
                    <CiSearch size={24}/>
                    <button className="relative cursor-pointer" onClick={() => setIsCardPopupOpen(!isCardPopupOpen)}>
                        <FiShoppingBag size={24}/>
                        <div className="bg-primary rounded-full w-3.5 h-3.5 absolute -top-1 -right-1 text-[10px] text-white text-center">
                            3
                        </div>
                        
                    </button>
                    {isCardPopupOpen && <CardPopup />}
                </div>
            </div>
            
        </header>
    );
};

export default Header;