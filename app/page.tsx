import CallBack from "@/components/CallBack";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MissionVision from "@/components/MissionVision";
import Overview from "@/components/Overview";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MissionVision />
        <Overview />
        <CallBack />
      </main>
      <Footer />
    </>
  );
}
