import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PainSection } from './components/PainSection'
import { FolderArchive } from './components/FolderArchive'
import { SocialSection } from './components/SocialSection'
import { ResultsSection } from './components/ResultsSection'
import { DirectionsSection } from './components/DirectionsSection'
import { ApproachSection } from './components/ApproachSection'
import { WhySection } from './components/WhySection'
import { FAQSection } from './components/FAQSection'
import { FinalCTA } from './components/FinalCTA'
import { ContactsSection } from './components/ContactsSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainSection />
        <FolderArchive />
        <SocialSection />
        <ResultsSection />
        <DirectionsSection />
        <ApproachSection />
        <WhySection />
        <FAQSection />
        <FinalCTA />
        <ContactsSection />
      </main>
      <Footer />
    </>
  )
}

export default App
