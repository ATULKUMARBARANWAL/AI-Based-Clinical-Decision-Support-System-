import Header from "@/shared/Header";
import {
  Stethoscope,
  ClipboardList,
  Clock,
  ShieldCheck
} from "lucide-react";
import HeroSection from "../sections/HeroSection";
import StatisticsSection from "../sections/StatisticsSection";
import AboutSection from "../sections/AboutSection";
import ServicesSection from "../sections/ServicesSection";
import CareJourneySection from "../sections/CareJourneySection";
import WhyChooseUsSection from "../sections/WhyChooseUsSection";
import AppointmentSection from "../sections/AppointmentSection";
import ContactSection from "../sections/ContactSection";
import Footer from "@/shared/Footer";
import type { Service, Stat } from '../types/landing.types';
const services: Service[] = [
  {
    title: 'Patient health records',
    description: 'Keep symptoms, medical history, allergies and current medicines together, ready for your clinician to review.',
    icon: 'records'
  },
  {
    title: 'Clinical assessments',
    description: 'Share a detailed health assessment with your doctor, including symptoms and vital signs, to support informed decisions.',
    icon: 'assessment'
  },
  {
    title: 'Health monitoring',
    description: 'Review previous observations and assessments over time to help your care team understand changes in your health.',
    icon: 'monitoring'
  },
  {
    title: 'Clinical reports',
    description: 'Read clinician-reviewed summaries and documented next steps in your patient portal.',
    icon: 'reports'
  },
  {
    title: 'Decision support',
    description: 'Help clinicians consider relevant clinical information and evidence before making their own decisions.',
    icon: 'review'
  },
  {
    title: 'Patient portal',
    description: 'Submit health information and revisit your assessment history from one convenient digital workspace.',
    icon: 'access'
  }
];
const stats: Stat[] = [
  {
    value: '12,500+',
    label: 'Registered patients'
  },
  {
    value: '9,800+',
    label: 'Completed case reviews'
  },
  {
    value: '120+',
    label: 'Doctors in network'
  },
  {
    value: '8 years',
    label: 'Healthcare experience'
  },
  {
    value: '24/7',
    label: 'Target portal access'
  },
  {
    value: 'Mon–Fri',
    label: 'Illustrative clinician hours'
  }
];
const principles = [['Our mission', 'Make health information accessible and useful throughout the care journey.'], ['Our vision', 'Support a future where technology strengthens, rather than replaces, clinical judgement.']];
const steps = [
  [
    '01',
    'Share your health details',
    'Enter symptoms, medical history and any available readings.'
  ],
  [
    '02',
    'Clinical review',
    'Your clinician reviews the information and considers relevant decision support.'
  ],
  [
    '03',
    'Understand your next steps',
    'Return to your portal to view a clinician-reviewed report.'
  ]
];
const benefits = [
  {
    icon: Stethoscope,
    title: 'Clinician-led care',
    description: 'Your doctor reviews clinical information and makes the final care decisions.'
  },
  {
    icon: ClipboardList,
    title: 'Connected health records',
    description: 'Keep symptoms, medical history and readings together in one place.'
  },
  {
    icon: Clock,
    title: 'Convenient digital access',
    description: 'Revisit your assessment history and reviewed reports through your portal.'
  },
  {
    icon: ShieldCheck,
    title: 'Informed decisions',
    description: 'Clinical decision support helps your doctor consider relevant information.'
  },
];
const links = [
  ["Home", "#home"],
  ["About us", "#about"],
  ["Our services", "#services"],
  ["Why choose us", "#why-choose-us"],
  ["Contact", "#contact"]
];
export default function LandingContainer() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header links={links} />

      <main
        id="home"
        className="scroll-mt-24"
      >
        <HeroSection />
        <StatisticsSection stats={stats} />
        <AboutSection principles={principles} />
        <ServicesSection services={services} />
        <CareJourneySection steps={steps} />
        <WhyChooseUsSection benefits={benefits} />
        <AppointmentSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
