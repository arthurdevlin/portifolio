import {
  Navbar,
  Hero,
  Features,
  Testimonials,
  Pricing,
  Footer,
} from "./components";

function App() {
  return (
    <div className="min-h-screen overflow-hidden text-white bg-slate-800">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
