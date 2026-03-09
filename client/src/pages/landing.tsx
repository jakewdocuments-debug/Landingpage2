import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  Compass,
  MapPin,
  Palmtree,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Search,
  Calendar,
  CreditCard,
  MessageSquare,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";

import betaSquadImg from "@assets/image_1771932579421.png";
import skyShowtimeImg from "@assets/image_1771932692172.png";
import founderImg from "@assets/IMG_1887_1769704699981.jpeg";
import partnerLogo from "@assets/DialAFlight_Logo_1769770898316.png";
import allPartnersLogo from "@assets/PHOTO-2026-01-29-18-00-21_1769770972736.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

function LogoMark() {
  return (
    <div className="relative grid size-9 place-items-center rounded-xl border bg-card/60 shadow-sm" data-testid="img-logo">
      <div className="absolute inset-0 rounded-xl shimmer-border" />
      <div className="relative grid size-9 place-items-center rounded-xl bg-card/70">
        <Compass className="size-5 text-primary" strokeWidth={2.2} />
      </div>
    </div>
  );
}

function Step({ number, title, desc, icon: Icon }: { number: string; title: string; desc: string; icon: any }) {
  return (
    <div className="relative flex gap-6 pb-12 last:pb-0" data-testid={`row-step-${number}`}>
      <div className="flex flex-col items-center">
        <div className="grid size-10 place-items-center rounded-full border bg-card font-bold text-primary shadow-sm">
          {number}
        </div>
        <div className="h-full w-px bg-border" />
      </div>
      <div className="pt-1">
        <div className="flex items-center gap-2 font-semibold tracking-tight text-foreground md:text-lg">
          <Icon className="size-5 text-primary/80" />
          {title}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
          {desc}
        </p>
      </div>
    </div>
  );
}

function Testimonial({ quote, name, destination }: { quote: string; name: string; destination: string }) {
  return (
    <Card className="glass rounded-2xl p-6">
      <div className="flex items-center gap-1 mb-4" aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="size-3.5 text-amber-500" fill="currentColor" />
        ))}
      </div>
      <p className="text-sm leading-relaxed italic text-foreground/90" data-testid={`text-testimonial-quote-${name}`}>
        “{quote}”
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary font-semibold">
          {name[0]}
        </div>
        <div>
          <div className="text-sm font-semibold" data-testid={`text-testimonial-name-${name}`}>{name}</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <MapPin className="size-3" />
            {destination}
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function LuxuryTravelLanding() {
  const [submitted, setSubmitted] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="aurora-bg grain">
        <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <LogoMark />
                <div className="min-w-0">
                  <div className="font-semibold tracking-tight text-xl" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }} data-testid="text-brand">
                    The Travel Entrepreneur
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Bespoke Travel For Visionaries</div>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-border md:block" aria-hidden="true" />
              <div className="hidden flex-col items-center md:flex">
                <span className="mb-1 text-[8px] font-bold uppercase tracking-tighter text-muted-foreground/80">In Partnership With</span>
                <img src={partnerLogo} alt="DialAFlight Logo" className="h-8 w-auto object-contain opacity-90" />
              </div>
            </div>

            <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
              <a href="#process" className="text-muted-foreground hover:text-foreground transition-colors">How it Works</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">Testimonials</a>
            </nav>

            <Button className="rounded-full px-6 shadow-lg shadow-primary/20" data-testid="button-plan-trip" onClick={() => document.getElementById('questionnaire')?.scrollIntoView({ behavior: 'smooth' })}>
              Plan My Escape
            </Button>
          </div>
        </header>

        <main>
          {/* Hero Section */}
          <section className="mx-auto max-w-6xl px-4 pt-14 pb-20 md:px-6 md:pt-24 md:pb-32 flex flex-col items-center text-center">
            <motion.div variants={container} initial="hidden" animate="show" className="w-full max-w-4xl">
              <motion.div variants={fadeUp} className="space-y-8 flex flex-col items-center">
                <Badge variant="secondary" className="rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border-primary/20">
                  Luxury Experiences
                </Badge>
                <div className="aspect-video w-full rounded-[2.5rem] bg-black/5 flex items-center justify-center border-2 border-dashed border-primary/20 relative overflow-hidden group shadow-2xl shimmer-border">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                  <div className="relative text-center space-y-3 p-8">
                    <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                      <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white">
                        <ArrowRight className="size-6 rotate-[-45deg]" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>VSL Placeholder</h3>
                    <p className="text-sm text-muted-foreground max-w-[280px]">Your Video Sales Letter will be placed here. Perfectly framed to capture attention.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </section>

          {/* Step by Step Process */}
          <section id="process" className="bg-white/40 border-y py-24 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-4 md:px-6">
              <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-16 items-start">
                <div>
                  <h2 className="text-4xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>
                    How it works.
                  </h2>
                  <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                    We've spent years building relationships with the world's most exclusive properties to ensure you get the VIP treatment you deserve.
                  </p>
                  <div className="mt-8 p-6 glass rounded-2xl border-primary/20 border">
                    <div className="flex items-center gap-3 text-primary font-semibold">
                      <Sparkles className="size-5" />
                      Our Luxury Promise
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      No cookie-cutter packages. Every trip is researched from scratch based on your specific tastes and budget requirements.
                    </p>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Step 
                    number="01" 
                    title="Discovery Session" 
                    icon={MessageSquare}
                    desc="Tell us your dreams. We start with a deep dive into your travel style, previous favorite trips, and must-have amenities."
                  />
                  <Step 
                    number="02" 
                    title="The Deep Research" 
                    icon={Search}
                    desc="Our experts scour our exclusive network to create a bespoke selection of options tailored specifically to you and your vision."
                  />
                  <Step 
                    number="03" 
                    title="Bespoke Refinement" 
                    icon={Sparkles}
                    desc="We fine-tune the selected itinerary, adding private transfers, exclusive dining reservations, and 'un-googleable' experiences."
                  />
                  <Step 
                    number="04" 
                    title="Effortless Departure" 
                    icon={Globe}
                    desc="You receive a detailed digital itinerary. We handle every booking and provide 24/7 concierge support during your stay."
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section id="testimonials" className="mx-auto max-w-6xl px-4 py-24 md:px-6">
            <div className="text-center space-y-4 mb-8">
              <h2 className="text-4xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>
                Trusted by Discerning Travelers
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Read how we've helped our clients find tranquility and adventure across the globe.
              </p>
            </div>

            {/* Featured Duncan Gibb Testimonial */}
            <motion.div variants={fadeUp} className="mb-12">
              <Card className="glass overflow-hidden rounded-[2.5rem] border-primary/20 border-2">
                <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-5 text-amber-500" fill="currentColor" />
                    ))}
                  </div>
                  <div className="space-y-4">
                    <p className="text-xl md:text-2xl leading-relaxed font-medium italic text-foreground/90">
                      “One of the things that really stands out is how well he knows our preferences... He doesn’t even need to ask anymore; it just happens as standard.”
                    </p>
                    <div className="space-y-4 text-muted-foreground leading-relaxed md:columns-2 gap-8">
                      <p>
                        I honestly couldn’t recommend Jake at DialAFlight highly enough. He’s been looking after all our family travel arrangements for the past six years, and from the very first interaction I knew we were in safe hands. I actually discovered him through an Instagram post, sent a quick DM, and within minutes Jake personally called me.
                      </p>
                      <p>
                        We’re a family of four and I now wouldn’t use anyone else. Jake and his team handle all our long-haul business class trips with airlines like Emirates or Etihad, and every single holiday has been seamless. He already knows exactly where we like to sit—my wife and I together in a middle “cube” with the boys on the window seats. It just happens as standard, which sums up the level of personal service perfectly.
                      </p>
                      <p>
                        His knowledge of the luxury travel industry is second to none. What really sets him apart though is the accessibility—being able to message on WhatsApp makes it feel like having a personal travel concierge whenever you need.
                      </p>
                      <p>
                        Despite that VIP level of service, I’ve never found his prices beaten. Over the years he’s organised everything from African safaris and sailing adventures in Thailand to beach escapes in Mauritius and Dubai, all flawlessly executed. If you want expert advice and outstanding service, they are simply the best.
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-primary/10 flex items-center gap-4">
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">D</div>
                    <div>
                      <div className="text-lg font-bold">Duncan Gibb</div>
                      <div className="text-sm text-muted-foreground">Premium Client (6+ Years)</div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Featured Beta Squad Testimonial */}
            <motion.div variants={fadeUp} className="mb-12">
              <Card className="glass overflow-hidden rounded-[2.5rem] border-primary/20 border-2">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative aspect-square md:aspect-auto h-full min-h-[300px] bg-black">
                    <img 
                      src={betaSquadImg} 
                      alt="Beta Squad" 
                      className="absolute inset-0 w-full h-full object-contain p-4"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center space-y-4">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-4 text-amber-500" fill="currentColor" />
                      ))}
                    </div>
                    <div className="space-y-3">
                      <p className="text-lg md:text-xl leading-relaxed font-medium italic text-foreground/90">
                        “We genuinely couldn’t do what we do without these guys.”
                      </p>
                      <div className="text-sm text-muted-foreground leading-relaxed space-y-2">
                        <p>
                          Working with Jake and the team at DialAFlight has been a game changer for our travel requirements. As content creators, our schedules are often unpredictable and involve complex logistics. 
                        </p>
                        <p>
                          They handle everything from multi-city bookings to last-minute changes with incredible efficiency and a personal touch that is hard to find elsewhere. We couldn't recommend them more highly for anyone looking for a seamless, professional travel service.
                        </p>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-primary/10 flex items-center gap-4">
                      <div className="size-10 rounded-full bg-black flex items-center justify-center text-white font-bold text-lg">B</div>
                      <div>
                        <div className="text-base font-bold">Beta Squad</div>
                        <div className="text-xs text-muted-foreground">Content Creators & Visionaries</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Featured SkyShowtime Testimonial */}
            <motion.div variants={fadeUp} className="mb-12">
              <Card className="glass overflow-hidden rounded-[2.5rem] border-primary/20 border-2">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-5 text-amber-500" fill="currentColor" />
                      ))}
                    </div>
                    <div className="space-y-4">
                      <p className="text-xl md:text-2xl leading-relaxed font-medium italic text-foreground/90">
                        “Their team handles last-minute changes, route adjustments, and various inquiries with remarkable patience and calmness.”
                      </p>
                      <div className="space-y-4 text-muted-foreground leading-relaxed">
                        <p>
                          As an EA to a CEO, my role often demands a high level of organisation and adaptability, especially when it comes to travel arrangements. For long-haul trips, I rely on Dial a Flight, and they have consistently exceeded my expectations.
                        </p>
                        <p>
                          They are incredibly informative and always go the extra mile to secure the best deals possible, presenting me with tailored options that meet my boss's preferences.
                        </p>
                        <p>
                          What I appreciate most is their personalised service. They have taken the time to understand my boss's needs and preferences, which makes the entire process seamless. I wholeheartedly recommend Dial a Flight for anyone seeking exceptional travel support.
                        </p>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-primary/10 flex items-center gap-4">
                      <div className="size-12 rounded-full overflow-hidden bg-white flex items-center justify-center p-2 border">
                        <img src={skyShowtimeImg} alt="SkyShowtime" className="w-full h-auto" />
                      </div>
                      <div>
                        <div className="text-lg font-bold">Executive Assistant to CEO</div>
                        <div className="text-sm text-muted-foreground">SkyShowtime</div>
                      </div>
                    </div>
                  </div>
                  <div className="relative aspect-square md:aspect-auto h-full min-h-[400px] bg-[#50119e]">
                    <img 
                      src={skyShowtimeImg} 
                      alt="SkyShowtime" 
                      className="absolute inset-0 w-full h-full object-contain p-12"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent" />
                  </div>
                </div>
              </Card>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              <Testimonial 
                quote="Worked with Jake on booking several holidays, one to the Seychelles which was a family trip, incredibly complex and stressful with different hotels, different requirements, Jake was incredible, he messaged the hotels, we spoke whenever we needed to, before Jake we were going insane, with Jake it was sorted quickly, efficiently and care. Booking that one trip gave me confidence to book several more with him and now my entire family use Jake for their holidays. Can’t recommend highly enough."
                name="David Maclennan"
                destination="Seychelles"
              />
              <Testimonial 
                quote="We have consistently received outstanding service from DialAFlight. Our clients are high-profile athletes with demanding and often last-minute travel requirements, and the team handles every request with efficiency, discretion, and professionalism."
                name="24/7 Concierge"
                destination="Worldwide"
              />
              <Testimonial 
                quote="Jake and the team have helped me with everything from trips to the Maldives and Dubai to a big multi-stop trip around America, and every time the service has been 10/10. I usually book very last minute, most of the time I just WhatsApp Jake with a rough plan and he sorts the rest."
                name="Albie Saliba"
                destination="Shoosh Nightclub"
              />
            </div>
          </section>

          <section id="questionnaire" className="mx-auto max-w-3xl px-4 py-24 md:px-6">
            <Card className="glass shimmer-border overflow-hidden rounded-[2rem] p-8 md:p-12">
              {!submitted ? (
                <div className="space-y-8">
                  <div className="text-center space-y-4">
                    <div className="space-y-4">
                      <Label htmlFor="timing" className="text-lg font-semibold text-foreground text-center block">Are you planning a trip in the next 12 months?</Label>
                      <select id="timing" required className="flex h-12 w-full max-w-sm mx-auto rounded-full border border-input bg-white px-6 py-2 text-base font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 shadow-sm" data-testid="select-timing">
                        <option value="yes">Yes</option>
                        <option value="no">No / Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  <div className="text-center space-y-2 pt-4">
                    <h2 className="text-3xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>
                      Apply for a Consultation Call
                    </h2>
                    <p className="text-muted-foreground">
                      We limit new clients to 30 a month to maintain our signature service and quality.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" required placeholder="John Doe" className="bg-white/50" data-testid="input-name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" required placeholder="john@example.com" className="bg-white/50" data-testid="input-email" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="residency">Are you a UK/UAE resident?</Label>
                        <select id="residency" required className="flex h-10 w-full rounded-md border border-input bg-white/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" data-testid="select-residency">
                          <option value="">Select option</option>
                          <option value="uk">UK Resident</option>
                          <option value="uae">UAE Resident</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service-type">What are you looking for?</Label>
                        <select id="service-type" required className="flex h-10 w-full rounded-md border border-input bg-white/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" data-testid="select-service-type">
                          <option value="">Select option</option>
                          <option value="quotes">Just a few quotes for something I've found</option>
                          <option value="advice">Expert advice and recommendations</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" required placeholder="+1 (555) 000-0000" className="bg-white/50" data-testid="input-phone" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="budget">Planned Budget (GBP)</Label>
                        <select id="budget" required className="flex h-10 w-full rounded-md border border-input bg-white/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" data-testid="select-budget">
                          <option value="">Select budget range</option>
                          <option value="less-5k">Less than £5,000</option>
                          <option value="5-10k">£5,000 - £10,000</option>
                          <option value="10-20k">£10,000 - £20,000</option>
                          <option value="20-50k">£20,000 - £50,000</option>
                          <option value="50k-plus">£50,000+</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="info">Tell us about your dream trip</Label>
                      <Textarea 
                        id="info" 
                        required 
                        placeholder="Destination ideas, preferred dates, number of travelers, and any special requests..." 
                        className="bg-white/50 min-h-[120px]"
                        data-testid="input-trip-info"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="call-preference">Preferred Time/Day for a Call</Label>
                      <Input id="call-preference" required placeholder="e.g. Tuesday afternoons or anytime after 6pm" className="bg-white/50" data-testid="input-call-preference" />
                    </div>

                    <Button type="submit" className="w-full h-14 rounded-full text-lg shadow-xl shadow-primary/20" data-testid="button-submit-form">
                      Submit My Inquiry
                    </Button>
                  </form>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="size-20 bg-emerald-100 text-emerald-600 rounded-full grid place-items-center mx-auto">
                    <Check className="size-10" strokeWidth={3} />
                  </div>
                  <h2 className="text-3xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>
                    Inquiry Received
                  </h2>
                  <p className="text-muted-foreground text-lg max-w-md mx-auto">
                    Thank you. A luxury travel specialist will review your details and contact you via email shortly to schedule your discovery call.
                  </p>
                  <Button variant="outline" className="rounded-full" onClick={() => setSubmitted(false)}>
                    Send another inquiry
                  </Button>
                </motion.div>
              )}
            </Card>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="mx-auto max-w-4xl px-4 py-24 md:px-6">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to know about booking your luxury travel with The Travel Entrepreneur.
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full space-y-4" data-testid="accordion-faq">
              {[
                {
                  q: "How do you get paid?",
                  a: "We are remunerated by the airlines and hotels directly, meaning there is no added cost to the traveller for our bespoke curation services.",
                },
                {
                  q: "What if our plans change?",
                  a: "We handle all last-minute alterations and changes on your behalf. Please note that while we advocate for you, we are bound by the specific rules and policies of the airlines and accommodations booked.",
                },
                {
                  q: "Can I pay with a deposit?",
                  a: "In most cases, yes. You can often secure your booking with a small deposit, depending on the specific travel package and how far in advance you are booking.",
                },
                {
                  q: "Do I still earn points with airlines?",
                  a: "Absolutely. You will continue to earn your frequent flyer points and status credits just as you would if booking directly.",
                },
                {
                  q: "Are you ABTA and ATOL protected?",
                  a: "Yes, we are fully ABTA and ATOL protected, ensuring your investment and travel plans are completely secure.",
                },
                {
                  q: "Are you more expensive than booking online?",
                  a: "No. In fact, we are often more cost-effective than booking with the airline or hotel directly due to our exclusive industry rates and relationships.",
                },
                {
                  q: "How do I pay?",
                  a: "We accept all major credit cards including overseas cards. You can pay over the phone, via a secure payment link, or by bank transfer.",
                },
                {
                  q: "How do you have access to these exclusive rates?",
                  a: "We work through DialAFlight, who have been industry leaders for over 44 years. This partnership gives us access to amazing, non-public rates that we pass directly to you.",
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="glass rounded-2xl px-6 border">
                  <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </main>

        <section className="border-t bg-white/40 py-16 backdrop-blur-sm">
          <div className="mx-auto max-w-5xl px-4 md:px-6">
            <div className="text-center space-y-2 mb-10">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">Some of Our Partners</h2>
              <div className="h-px w-12 bg-primary/20 mx-auto" />
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-sm border bg-white/50 p-2">
              <img 
                src={allPartnersLogo} 
                alt="Our Airline and Hotel Partners" 
                className="w-full h-auto object-contain opacity-90 grayscale hover:grayscale-0 transition-all duration-500" 
              />
            </div>
          </div>
        </section>

        <footer className="border-t bg-white/40 py-12 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                <LogoMark />
                <div className="font-semibold tracking-tight text-xl" style={{ fontFamily: "Space Grotesk, var(--font-sans)" }}>
                  The Travel Entrepreneur
                </div>
              </div>
              <div className="flex gap-8 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
                <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              </div>
              <div className="text-sm text-muted-foreground">
                © {year} The Travel Entrepreneur. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
