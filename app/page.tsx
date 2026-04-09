import SkinCarePromo from "@/components/hero-section"

import AboutSection from "@/components/about-section"
import ConsultationSection from "@/components/consultation-section"

import FooterSection from "@/components/footer"
import ClinicLocationMap from "@/components/maps"
import Header from "@/components/header"
import FormComponent from "@/components/contact-form"
import WhyFinesseSection from "@/components/fisness"
import ExpertsSection from "@/components/expertssection"
import InstagramTestimonials from "@/components/video-testimonials"
import Youtubevideo from "@/components/youtube"



export default function HomePage() {
  return (
    <>
    <main className="min-h-screen">
      <Header />
      <SkinCarePromo />
  
      <AboutSection />
      <section id="form">
      <FormComponent />
      </section>
      <ConsultationSection />
      <WhyFinesseSection />
      <ExpertsSection />
      <Youtubevideo />

      <ClinicLocationMap />
      <FooterSection />
    </main>
    </>
  )
}
