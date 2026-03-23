import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { Impact } from './components/Impact';
import { Team } from './components/Team';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Partners } from './components/Partners';
import { GetInvolved } from './components/GetInvolved';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="size-full">
      <Header />
      <Hero imageUrl="https://images.unsplash.com/photo-1710092784814-4a6f158913b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjb21tdW5pdHklMjBzZXJ2aWNlJTIwdm9sdW50ZWVycyUyMGhlbHBpbmclMjBwZW9wbGV8ZW58MXx8fHwxNzc0MjU1ODg3fDA&ixlib=rb-4.1.0&q=80&w=1080" />
      <About />
      <Programs />
      <Impact />
      <Team />
      <Testimonials />
      <Gallery />
      <Partners />
      <GetInvolved />
      <Contact />
      <Footer />
    </div>
  );
}