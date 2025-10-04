import BestSellers from "./_components/BestSellers/BestSellers";
import Hero from "./_components/Hero/Hero";
import About from "@/core/components/About/About";
import Contact from "@/core/components/Contact/Contact";

export default async function Home() {
    return (
        <main>
            <Hero />
            <BestSellers />
            <About />
            <Contact />
        </main>
    );
}
