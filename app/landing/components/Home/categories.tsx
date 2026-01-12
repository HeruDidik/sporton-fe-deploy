import Link from "next/link";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";

const CategoryList = [
    {
        name: "Running",
        imgUrl: "category-running.svg",
    },
    {
        name: "Tennis",
        imgUrl: "category-running-1.svg",
    },
    {
        name: "Football",
        imgUrl: "category-football.svg",
    },
    {
        name: "Basketball",
        imgUrl: "category-basketball.svg",
    },
    {
        name: "Badminton",
        imgUrl: "category-badminton.svg",
    },
    {
        name: "Swimming",
        imgUrl: "category-swimming.svg",
    },
];

const CategorySection = () => {
    return (
        <section id="category-section" className="container mx-auto pb-10">
            <div className="flex justify-between">
                <h2 className="font-bold text-2xl"> Browse By Categories</h2>
                <Link href="#" className="flex gap-2 text-primary font-medium self-center">
                    See All Categories
                    <FaArrowRight className="self-center"/>
                </Link>
            </div>
            <div className="grid grid-cols-6 gap-12 mt-8">
                {CategoryList.map((Category, index) => (
                   <div className="rounded-lg bg-linear-to-r from-[#F1F1F1] to-[#F7F7F7] w-full aspect-square flex flex-col items-center justify-center gap-4" key={index}>
                    <Image src={`/images/category/${Category.imgUrl}`} 
                        width={86}
                        height={86}
                        alt={Category.name}
                        className="mb-2.5"/>
                    <div className="text-primary font-medium text-xl text-center">
                        {Category.name}
                    </div>
                </div> 
                ))}
                
            </div>
        </section>
    );
};

export default CategorySection;
