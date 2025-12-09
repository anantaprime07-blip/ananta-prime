import Hero from "./components/home/Hero";
import ProblemAndOpportunity from "./components/home/ProblemAndOpportunity";
import SolutionAdvantage from "./components/home/SolutionAdvantage";
import ChooseAnantaPrime from "./components/home/ChooseAnantaPrime"; 
import OurServicesSlidingGallery from "./components/home/OurServicesSlidingGallery";
import CTATextileSupplyChain from "./components/home/CTATextileSupplyChain";

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemAndOpportunity />
      <SolutionAdvantage />
      <ChooseAnantaPrime />
      <OurServicesSlidingGallery />
      <CTATextileSupplyChain />
    </>
  );
}