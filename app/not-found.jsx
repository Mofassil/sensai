import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
    return (
        <section className="relative flex flex-col min-h-screen bg-white font-serif overflow-hidden">
            <div 
                className="absolute inset-0" 
                style={{ 
                    backgroundImage: "url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "100vh",
                    width: "100vw",
                }}
            >
            </div>
            <div className="relative z-10 flex-grow flex flex-col items-center justify-start px-4">
                <h3 className="text-4xl md:text-6xl font-bold text-black mt-20">Look like you're lost</h3>
                <p className="text-2xl md:text-lg text-black mt-4">The page you are looking for is not available!</p>
            </div>
            <div className="relative z-10 flex justify-center mb-10">
                <Link 
                    href="/" 
                    className="inline-block px-4 md:px-6 py-2 md:py-3  text-green-600 border-2 border-green-600 rounded transition-all duration-300 ease-in-out hover:bg-green-600 hover:text-white"
                >
                    Go to Home
                </Link>
            </div>
        </section>
    );
}