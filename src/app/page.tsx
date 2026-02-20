import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Check, Zap, Calendar, BarChart, FileText, MessageCircle, Bot, SlidersHorizontal, BookOpen } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const featureImages = {
  estimator: PlaceHolderImages.find(p => p.id === 'feature-estimator'),
  dashboard: PlaceHolderImages.find(p => p.id === 'feature-dashboard'),
  booking: PlaceHolderImages.find(p => p.id === 'feature-booking'),
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <PricingSection />
        <SmsPreviewSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4 font-headline">
          Smart Estimates for Electricians
        </h1>
        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl mb-8">
          PowerBid™ is an all-in-one electrical estimating platform that helps you create accurate bids, manage projects, and win more jobs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/estimator">Try Demo</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#features">Watch Overview</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: <SlidersHorizontal className="w-8 h-8 text-accent" />,
    title: 'Project Estimator Simulator',
    description: 'A multi-step form to simulate estimates: project type, area size, material quality, and dynamic price summaries.',
    image: featureImages.estimator,
    dataAiHint: 'blueprint tools'
  },
  {
    icon: <BarChart className="w-8 h-8 text-accent" />,
    title: 'Dynamic Pricing Dashboard',
    description: 'Simulate estimate breakdowns, costs, and markup instantly with frontend calculations.',
    image: featureImages.dashboard,
    dataAiHint: 'dashboard charts'
  },
  {
    icon: <Calendar className="w-8 h-8 text-accent" />,
    title: 'Booking Simulation',
    description: 'A mock calendar UI to "book a consultation," with fake entries and smooth animations.',
    image: featureImages.booking,
    dataAiHint: 'calendar schedule'
  },
  {
    icon: <Bot className="w-8 h-8 text-accent" />,
    title: 'AI Pricing Analysis',
    description: 'Generate a detailed bill of materials and analyze effort from project plans using AI.',
    dataAiHint: 'robot circuit'
  },
  {
    icon: <BookOpen className="w-8 h-8 text-accent" />,
    title: 'Interactive Walkthrough Tool',
    description: 'AI-powered suggestions for job plans and schedules, including time-saving tips for experts.',
    dataAiHint: 'worker planning'
  },
  {
    icon: <MessageCircle className="w-8 h-8 text-accent" />,
    title: 'SMS Automation Preview',
    description: 'See example SMS notifications for estimate readiness and appointment confirmations.',
    dataAiHint: 'phone notification'
  },
]

function FeaturesSection() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Powerful Features, Simplified</h2>
          <p className="max-w-[600px] mx-auto text-muted-foreground mt-4">
            Explore the tools that make PowerBid™ the ultimate platform for electrical contractors.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col">
              <CardHeader className="flex flex-row items-start gap-4">
                {feature.icon}
                <div>
                  <CardTitle>{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{feature.description}</p>
                 {feature.image && (
                  <div className="mt-4 rounded-lg overflow-hidden aspect-video relative">
                    <Image src={feature.image.imageUrl} alt={feature.title} layout="fill" objectFit="cover" data-ai-hint={feature.dataAiHint} />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const tiers = [
    {
      name: 'Starter',
      price: '$49',
      features: ['5 Projects/Month', 'Basic Estimating Tools', 'Email Support'],
      cta: 'Choose Starter'
    },
    {
      name: 'Pro',
      price: '$99',
      isPopular: true,
      features: ['Unlimited Projects', 'Advanced Estimating Tools', 'AI Pricing Analysis', 'Priority Support'],
      cta: 'Choose Pro'
    },
    {
      name: 'Enterprise',
      price: 'Contact Us',
      features: ['Everything in Pro', 'Team Collaboration', 'Custom Integrations', 'Dedicated Account Manager'],
      cta: 'Contact Sales'
    }
  ];

  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Pricing Plans for Every Team</h2>
          <p className="max-w-[600px] mx-auto text-muted-foreground mt-4">
            Start for free and scale as you grow. No credit card required.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-accent ring-2 ring-accent' : ''}`}>
              <CardHeader>
                {tier.isPopular && <div className="text-right"><span className="inline-block bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full uppercase">Most Popular</span></div>}
                <CardTitle className="text-2xl font-headline">{tier.name}</CardTitle>
                <CardDescription className="text-4xl font-bold">{tier.price}<span className="text-lg font-normal text-muted-foreground">/mo</span></CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="w-5 h-5 text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="p-6">
                <Button className={`w-full ${tier.isPopular ? 'bg-accent hover:bg-accent/90 text-accent-foreground' : 'bg-primary-foreground text-primary border border-primary hover:bg-primary/10'}`} variant={tier.isPopular ? 'default' : 'outline'}>
                  {tier.cta}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmsPreviewSection() {
  return (
    <section className="py-12 md:py-24 lg:py-32">
       <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Stay Connected with SMS Alerts</h2>
            <p className="text-muted-foreground mt-4 max-w-prose">
              Keep your clients and team in the loop with automated SMS notifications for important updates like estimate approvals, appointment confirmations, and project milestones.
            </p>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="inline-flex items-center gap-2 mt-4 text-sm text-muted-foreground cursor-pointer">
                    Powered by <Zap className="w-4 h-4 text-yellow-500" /> Twilio
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>SMS functionality is mocked for this demo.</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-auto bg-gray-800 rounded-[2rem] p-4 shadow-2xl">
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-gray-900 rounded-full"></div>
              <div className="space-y-4 mt-6">
                <div className="flex justify-start">
                  <div className="bg-gray-700 text-white p-3 rounded-lg max-w-[80%]">
                    <p className="font-bold text-sm">PowerBid™</p>
                    <p className="text-sm">Your estimate #2024-A5 is ready for review. Click here to view.</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white p-3 rounded-lg max-w-[80%]">
                    <p className="text-sm">Thanks!</p>
                  </div>
                </div>
                <div className="flex justify-start">
                   <div className="bg-gray-700 text-white p-3 rounded-lg max-w-[80%]">
                    <p className="font-bold text-sm">PowerBid™</p>
                    <p className="text-sm">Appointment confirmed for Tues, Dec 10th at 9:00 AM.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
       </div>
    </section>
  )
}


function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Get in Touch</h2>
          <p className="max-w-[600px] mx-auto text-muted-foreground mt-4">
            Have questions? We'd love to hear from you.
          </p>
        </div>
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-6">
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Name" />
                <Input type="email" placeholder="Email" />
              </div>
              <Input placeholder="Subject" />
              <Textarea placeholder="Your message" />
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
