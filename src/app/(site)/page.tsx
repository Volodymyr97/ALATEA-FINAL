import Hero from '@/components/blocks/Hero'
import AboutSection from '@/components/blocks/AboutSection'
import ServicesGrid from '@/components/blocks/ServicesGrid'
import ContactForm from '@/components/blocks/ContactForm'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesGrid />
      <ContactForm />
    </>
  )
}