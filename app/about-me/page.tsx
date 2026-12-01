import { getPortfolioData } from "@/lib/data";
import { Github, House, Linkedin, Mailbox } from "lucide-react";
import { Merienda, Montserrat } from "next/font/google";
import Link from "next/link";

const merienda = Merienda({ subsets: ["latin"], weight: ["400", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "600"] });

interface HistoryItem {
    year: string;
    text: string;
}

export default async function Timeline() {
    const { history } = await getPortfolioData();
    const levels: HistoryItem[] = history ?? [];
    return (
        <div className="min-h-screen flex flex-col items-center justify-center py-10 px-5 size-full ">
            <section className="max-w-3xl text-center text-white mb-10">
                <h1 className={`${merienda.className} text-5xl mb-4 text-white`}>About Me</h1>
                <p className={`${montserrat.className} text-lg text-gray-300 leading-relaxed`}>
                    I build intelligent systems and scalable DevOps-driven architectures.
                    Specializing in Agentic AI, Python, and Next.js, I bridge the gap between complex logic and dynamic experiences.
                </p>
                <p className={`${montserrat.className} mt-4 text-lg text-gray-300 leading-relaxed`}>
                    Currently focused on <a href="https://shortifye.netlify.app/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white"><strong>Shortify AI</strong></a> — a production tool for automated video shorts that I am refining and preparing to pitch to testers.
                    At the same time I enrolled in DigiSkills Cloud Computing to strengthen my infrastructure skills.
                </p>
                <p className={`${montserrat.className} mt-4 text-lg text-gray-300 leading-relaxed`}>
                    My path started in 2023 with HTML, CSS and JavaScript. I moved fast beyond JAM stack into Python, agent SDKs, FastAPI, multi-agent systems, and full multi-stack products.
                </p>
                <p className={`${montserrat.className} mt-4 text-lg text-gray-300 leading-relaxed`}>
                    Today I ship real AI tools, RAG systems, and serverless applications while continuing to level up in Cloud Computing.
                    Let&apos;s build the future together.
                </p>
            </section>

            <h2 className={`${merienda.className} text-5xl text-white`}>My Timeline</h2>
            {levels.map((item, index) => (
                <div key={index} className="flex flex-col items-center py-5">
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                        {/* those circles */}
                        <div
                            className="relative size-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-cover bg-center flex justify-center items-center text-white font-bold text-sm sm:text-lg bg-[url(/OO.jpg)]"
                        >
                            {item.year}
                        </div>
                        {/* those boxes */}
                        <div className="flex items-center gap-5 bg-white p-4 sm:p-5 rounded-2xl shadow-lg transition-all duration-500 hover:scale-105 text-center sm:text-left">
                            <p className="text-sm sm:text-lg text-black">{item.text}</p>
                        </div>
                    </div>
                    {index !== levels.length - 1 && (
                        <div className="w-1 bg-gray-300 h-12 sm:h-16 my-2"></div>
                    )}
                </div>
            ))}
            {/* Buttons  */}
            <p className="text-white text-lg mb-3">Click here for:</p>
            <section className="flex flex-col md:flex-row justify-center items-center gap-5">
                <a href="https://github.com/MuhammedSuhaib" target="_blank" rel="noopener noreferrer" title="GitHub Profile" className="flex flex-col items-center text-white">
                    <Github className="size-10" />
                    <span>GitHub Profile</span>
                </a>
                <a href="https://www.linkedin.com/in/suhaib1/" target="_blank" rel="noopener noreferrer" title="Linkedin Profile" className="flex flex-col items-center text-white">
                    <Linkedin className="size-10" />
                    <span>Linkedin Profile</span>
                </a>
                <Link href="/contact-us" className="flex flex-col items-center text-white">
                    <Mailbox className="size-10" />
                    <span>Contact Me</span>
                </Link>
                <Link href="/" className="flex flex-col items-center text-white">
                    <House className="size-10" />
                    <span>Home</span>
                </Link>
            </section>
        </div>
    );
}
