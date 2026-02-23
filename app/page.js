import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Scope from '@/components/Scope';
import ImportantDates from '@/components/ImportantDates';
import Publication from '@/components/Publication';
import Register from '@/components/Register';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Stats />
                <About />
                <Scope />
                <ImportantDates />
                <Publication />
                <Register />
            </main>
            <Footer />
        </>
    );
}
