import React from "react";
import {
  MessageCircle, Hand, Brain, Target, Baby, Users2, Award, Heart,
  Ear, Activity, Users, Stethoscope, Smile, BookOpen, Zap
} from "lucide-react";

export interface Service {
  id: number;
  icon: React.ReactNode;
  title: string;
  short: string;
  description: string;
  benefits?: string[];
  age?: string;
  image?: string;
}

export const services: Service[] = [
  {
    id: 1,
    icon: <Hand className="w-7 h-7" />,
    title: "Occupational Therapy",
    short: "Helping children develop fine motor skills, sensory processing, and daily living activities for greater independence.",
    description: "Helping children develop fine motor skills, sensory processing, and daily living activities for greater independence. Our therapists work on handwriting, self-care skills, sensory regulation, and coordination through playful activities.",
    age: "2 – 13 years",
    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80"
  },
  {
    id: 2,
    icon: <MessageCircle className="w-7 h-7" />,
    title: "Speech Therapy",
    short: "Improves speech, language, communication, and swallowing abilities.",
    description: "Improving communication skills, articulation, and language development for better expression and understanding. We help with speech delays, stuttering, voice disorders, and oral motor skills.",
    age: "18 months – 14 years",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80"
  },
  {
    id: 3,
    icon: <Brain className="w-7 h-7" />,
    title: "ABA Therapy",
    short: "Evidence-based therapy to improve behavior, learning, and social skills.",
    description: "Applied Behavior Analysis to promote positive behaviors and skill acquisition in children with autism. We use data-driven methods to build communication, social, and daily living skills.",
    age: "2 – 12 years",
    image: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800&q=80"
  },
  {
    id: 4,
    icon: <Heart className="w-7 h-7" />,
    title: "Child Psychology",
    short: "Supports emotional, behavioral, and mental well-being of children.",
    description: "Supporting emotional and mental health development through counseling and therapeutic interventions. Helps with anxiety, emotional regulation, behavioral issues, and family challenges.",
    age: "3 – 14 years",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80"
  },
  {
    id: 5,
    icon: <BookOpen className="w-7 h-7" />,
    title: "Learning Disability Support",
    short: "Specialized interventions to address challenges in reading, writing, and academic skills.",
    description: "Specialized interventions to improve academic and cognitive skills for children with dyslexia, dysgraphia, and other learning difficulties.",
    age: "4 – 14 years",
    image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=800&q=80"
  },
  {
    id: 6,
    icon: <Smile className="w-7 h-7" />,
    title: "Special Education (Pre-School)",
    short: "Early education programs designed for children with special needs.",
    description: "Early educational support tailored for children with special needs to prepare for school. Focuses on foundational skills, social development, and school readiness.",
    age: "2.5 – 6 years"
  },
  {
    id: 7,
    icon: <Target className="w-7 h-7" />,
    title: "Behavioural Modification Therapy",
    short: "Techniques to encourage positive behaviors and reduce challenging ones.",
    description: "Techniques to encourage positive behaviors and reduce challenging ones. Includes functional assessments and parent training for consistent results at home and school.",
    age: "2 – 12 years"
  },
  {
    id: 8,
    icon: <Baby className="w-7 h-7" />,
    title: "Early Interventional Therapy",
    short: "Early support for developmental delays to maximize long-term outcomes.",
    description: "Early support for developmental delays to maximize long-term outcomes. Multidisciplinary approach focusing on motor, speech, cognitive and social development.",
    age: "0 – 5 years",
    image: "https://images.unsplash.com/photo-1587654780291-39c9f46a8c9c?w=800&q=80"
  },
  {
    id: 9,
    icon: <Zap className="w-7 h-7" />,
    title: "VR/AR BASED Therapy",
    short: "Innovative virtual and augmented reality therapy for skill development and engagement.",
    description: "Innovative virtual and augmented reality therapy for skill development and engagement. Uses immersive technology to make therapy fun and effective for various developmental needs.",
    age: "4 – 12 years"
  },
  {
    id: 10,
    icon: <Users className="w-7 h-7" />,
    title: "Autism/ASD/ADHD",
    short: "Comprehensive support for children with autism spectrum disorders and ADHD.",
    description: "Comprehensive support for children with autism spectrum disorders and ADHD. Combines behavioral, speech, occupational and social skills training tailored to each child.",
    age: "2 – 14 years",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80"
  },
  {
    id: 11,
    icon: <Target className="w-7 h-7" />,
    title: "Developmental Delay",
    short: "Targeted interventions to address delays in physical, cognitive, or social development.",
    description: "Targeted interventions to address delays in physical, cognitive, or social development. Individualized programs to help children catch up with their peers.",
    age: "1 – 8 years"
  },
  {
    id: 12,
    icon: <Activity className="w-7 h-7" />,
    title: "Cerebral Palsy",
    short: "Specialized therapy to improve mobility and manage symptoms of cerebral palsy.",
    description: "Specialized therapy to improve mobility and manage symptoms of cerebral palsy. Focuses on gross motor skills, posture, balance, and functional independence.",
    age: "1 – 14 years"
  },
  {
    id: 13,
    icon: <Users2 className="w-7 h-7" />,
    title: "Down's Syndrome",
    short: "Therapeutic support to enhance skills and quality of life for children with Down's syndrome.",
    description: "Therapeutic support to enhance skills and quality of life for children with Down's syndrome. Addresses speech, motor, cognitive and social development.",
    age: "0 – 14 years"
  },
  {
    id: 14,
    icon: <MessageCircle className="w-7 h-7" />,
    title: "Oral Motor Issues",
    short: "Therapy to improve feeding, swallowing, and speech-related oral motor functions.",
    description: "Therapy to improve feeding, swallowing, and speech-related oral motor functions. Helps children with chewing, swallowing difficulties and speech clarity.",
    age: "1 – 10 years"
  },
  {
    id: 15,
    icon: <Brain className="w-7 h-7" />,
    title: "Behavioural Disorder",
    short: "Strategies to manage and improve behaviors associated with various disorders.",
    description: "Strategies to manage and improve behaviors associated with various disorders. Includes assessment and structured interventions for emotional and behavioral challenges.",
    age: "2 – 12 years"
  },
  {
    id: 16,
    icon: <Target className="w-7 h-7" />,
    title: "Sensory Issues",
    short: "Sensory integration therapy to help process and respond to sensory input.",
    description: "Sensory integration therapy to help process and respond to sensory input. Uses specialized equipment and activities to improve sensory processing and regulation.",
    age: "2 – 10 years"
  },
  {
    id: 17,
    icon: <Activity className="w-7 h-7" />,
    title: "Physiotherapy",
    short: "Enhancing gross motor skills, strength, and mobility through physical exercises.",
    description: "Enhancing gross motor skills, strength, and mobility through physical exercises. Play-based therapy for children with movement difficulties, weakness or coordination issues.",
    age: "0 – 12 years",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
  },
  {
    id: 18,
    icon: <Ear className="w-7 h-7" />,
    title: "Audiometric Test",
    short: "Professional hearing assessments to identify and address auditory issues.",
    description: "Professional hearing assessments to identify and address auditory issues. Comprehensive hearing evaluations and support for children with hearing difficulties.",
    age: "All ages"
  },
  {
    id: 19,
    icon: <Ear className="w-7 h-7" />,
    title: "Newborn Hearing Screening",
    short: "Early detection of hearing loss in newborns using OAE and BERA screening.",
    description: "Critical early detection using advanced OAE and BERA tests. Early identification allows timely intervention for the best language development outcomes. We guide families through follow-up diagnostics and next steps.",
    age: "0 – 3 months",
    benefits: ["Non-invasive screening", "Same-day results", "Immediate family counseling", "Referral coordination for aids/implants"]
  },
  {
    id: 20,
    icon: <Ear className="w-7 h-7" />,
    title: "Pediatric Hearing Aid Consultation",
    short: "Guidance and fitting support for children’s digital hearing aids from leading brands.",
    description: "Expert selection, trial, and programming of pediatric hearing aids. Includes ear mold impressions, real ear measurements, and parent training for daily use and maintenance. We work with top brands for best outcomes.",
    age: "6 months – 14 years",
    benefits: ["Brand recommendations (Phonak, Oticon, Signia)", "Real-ear verification", "Parent training & maintenance", "Ongoing adjustments"]
  },
  {
    id: 21,
    icon: <Brain className="w-7 h-7" />,
    title: "Auditory Processing Disorder (APD) Evaluation",
    short: "Detailed testing and therapy for children who struggle to process what they hear.",
    description: "Comprehensive APD assessment and auditory training programs. Helps children who hear normally but have difficulty understanding speech in noise, following directions, or with phonological awareness.",
    age: "4 – 14 years"
  },
  {
    id: 22,
    icon: <Stethoscope className="w-7 h-7" />,
    title: "Swallowing & Feeding Therapy",
    short: "Specialized support for children with dysphagia, picky eating, or oral motor feeding challenges.",
    description: "Assessment and treatment of feeding/swallowing difficulties. Includes oral motor exercises, texture progression, and strategies to make mealtimes safe and enjoyable.",
    age: "0 – 12 years"
  },
];

export const team = [
  {
    name: "Dr. Meera Kothari",
    role: "Clinical Director & Speech-Language Pathologist",
    credentials: "Ph.D, CCC-SLP | RCI Registered | 14 years",
    bio: "Meera specializes in complex speech and language disorders, childhood apraxia, and autism spectrum communication. She leads our multidisciplinary approach with warmth and clinical excellence.",
    specialties: ["Speech & Language", "Autism", "Apraxia", "Voice Disorders"],
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=640&q=80",
  },
  {
    name: "Arjun Malhotra",
    role: "Lead Occupational Therapist",
    credentials: "MOT, OTR | 11 years",
    bio: "Arjun brings deep expertise in sensory integration and pediatric fine motor development. He creates individualized plans that help children gain independence with joy and play at the center.",
    specialties: ["Sensory Integration", "Motor Skills", "Handwriting", "Feeding Therapy"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=640&q=80",
  },
  {
    name: "Dr. Priya Shekhawat",
    role: "Board Certified Behavior Analyst (BCBA-D)",
    credentials: "Ph.D, BCBA-D | 9 years",
    bio: "Priya designs individualized ABA programs rooted in compassion and the latest research. She works closely with families to create meaningful, lasting behavior change.",
    specialties: ["ABA Therapy", "Social Skills", "Challenging Behaviors", "ADHD"],
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=640&q=80",
  },
  {
    name: "Saanvi Rao",
    role: "Developmental Therapist & Parent Coach",
    credentials: "M.Sc, RDT | 8 years",
    bio: "Saanvi specializes in early intervention and family-centered care. She is passionate about coaching parents to become powerful advocates and play partners for their children.",
    specialties: ["Early Intervention", "Parent Coaching", "Play Therapy", "Down Syndrome"],
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=640&q=80",
  },
  {
    name: "Dr. Rohan Bhatia",
    role: "Clinical Audiologist & Hearing Specialist",
    credentials: "M.Sc Audiology, RCI | 10 years",
    bio: "Rohan leads hearing assessments, newborn screening programs, and auditory processing evaluations. Experienced with pediatric hearing aids and family counseling for hearing loss.",
    specialties: ["Audiometric Testing", "Newborn Screening", "Auditory Processing", "Hearing Aids (Pediatric)"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=640&q=80",
  },
  {
    name: "Nisha Agarwal",
    role: "Senior Physiotherapist & CP Specialist",
    credentials: "MPT Pediatrics | 7 years",
    bio: "Nisha specializes in neuro-developmental therapy, gross motor rehabilitation for cerebral palsy, and coordination disorders. Focuses on functional mobility through play.",
    specialties: ["Physiotherapy", "Cerebral Palsy", "Gross Motor", "Balance & Coordination"],
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=640&q=80",
  },
];

export const galleryItems = [
  // Images
  { type: "image", src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80", alt: "Therapy room with toys and sensory equipment" },
  { type: "image", src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80", alt: "Child engaged in speech therapy session" },
  { type: "image", src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80", alt: "Happy children during group activity" },
  { type: "image", src: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=800&q=80", alt: "Child working on fine motor skills with therapist" },
  { type: "image", src: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkc3xlbnwwfHwwfHx8MA%3D%3D", alt: "Bright and colorful therapy play area" },
  { type: "image", src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80", alt: "Therapist interacting with young child" },
  { type: "image", src: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80", alt: "Parent and child during session" },
  { type: "image", src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", alt: "Physiotherapy session in progress" },
  { type: "image", src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80", alt: "Sensory integration activities" },
  { type: "image", src: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80", alt: "Children playing in safe environment" },
  { type: "image", src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80", alt: "Modern therapy centre interior" },
  { type: "image", src: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800&q=80", alt: "One-on-one therapy session" },
  { type: "image", src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80", alt: "Group therapy and social skills" },
  { type: "image", src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80", alt: "Warm and welcoming reception area" },

  // Videos
  {
    type: "video",
    src: "https://cdn.pixabay.com/video/2020/07/04/43843-437611786_large.mp4",
    poster: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80",
    alt: "Children playing and bonding in therapy"
  },
  {
    type: "video",
    src: "https://cdn.pixabay.com/video/2020/07/04/43843-437611786_large.mp4",
    poster: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80",
    alt: "Therapy session moments"
  },
];

export const teleRehabContent = {
  intro: "Our tele-rehab services provide personalized therapy sessions online, helping children improve communication, learning, and social skills without leaving home.",
  howItWorks: ["Schedule a session with our expert therapists online", "Receive guidance on setting up a safe and distraction-free space at home", "Interactive video therapy sessions tailored to your child’s needs", "Regular progress tracking and feedback for parents/caregivers"],
  benefits: ["Convenient therapy sessions from anywhere", "Access to specialized therapists without geographical limits", "Flexible scheduling to fit your routine", "Continuous support and guidance for parents at home", "Cost-effective and time-saving alternative to in-person visits"],
  whoCanBenefit: ["Children with speech and language delays", "Children with developmental disorders such as autism, ADHD, or cerebral palsy", "Children needing occupational or physiotherapy support at home", "Families seeking consistent therapy without commuting"],
  approach: ["Child-centered, engaging, and interactive sessions", "Individualized therapy plans based on assessment", "Practical exercises for home practice and reinforcement", "Close collaboration with parents and caregivers for effective outcomes"],
};

export const testimonials = [
  {
    quote: "The therapists are extremely patient and caring. We’ve seen remarkable improvement in our child’s speech and confidence within a few months. Highly recommended for any parent worried about delays.",
    name: "Mrs. Anjali Verma",
    relation: "Mother of Aarav, 4 years",
  },
  {
    quote: "Early intervention here made a huge difference. The structured therapy and regular feedback helped us understand our child’s progress clearly. Our son is now in mainstream school.",
    name: "Mr. Rahul Sharma",
    relation: "Father of a 5-Year-Old",
  },
  {
    quote: "A highly professional center with evidence-based practices. My daughter’s autism support program has transformed her social skills and daily routines. Thank you Bright Steps team.",
    name: "Dr. Neha Kapoor",
    relation: "Pediatric Consultant & Parent",
  },
  {
    quote: "My son’s sensory issues improved dramatically after a few months of OT. The team is warm, professional, and always keeps us updated with home strategies.",
    name: "Mrs. Priya Mehta",
    relation: "Mother of a 4-year-old",
  },
  {
    quote: "We started with teletherapy during lockdowns and the progress has been incredible. Our daughter now speaks in full sentences thanks to consistent support.",
    name: "Mr. & Mrs. Kapoor",
    relation: "Parents of 3-year-old",
  },
  {
    quote: "After the BERA hearing test and therapy plan, our baby is responding so much better. The audiologist explained everything patiently. Grateful for the newborn screening program.",
    name: "Mrs. Sunita Jain",
    relation: "Mother of 8-month-old",
  },
];

export const whyChoose = [
  {
    title: "True Multidisciplinary Care",
    desc: "Speech, OT, ABA, Physio, Psychology, Audiology and more — coordinated for your child by a single team.",
  },
  {
    title: "Clear Development Goals",
    desc: "We set age-appropriate and achievable goals, carefully tracking progress to support steady growth and confidence.",
  },
  {
    title: "Advanced Diagnostics",
    desc: "Hearing tests, newborn screening, APD evaluations and full developmental assessments under one roof.",
  },
  {
    title: "Family-First Approach",
    desc: "Parent coaching, home programs, and transparent reviews so progress continues beyond the clinic walls.",
  },
];

export const stats = [
  { number: "600+", label: "Families Supported" },
  { number: "6+", label: "Years of Excellence" },
  { number: "98%", label: "Parent Satisfaction" },
  { number: "12+", label: "Expert Therapists" },
];

export const approach = [
  {
    num: "01",
    title: "Individualized Therapy Plans",
    desc: "Customized programs tailored to each child’s unique developmental needs.",
  },
  {
    num: "02",
    title: "Early Intervention & Support",
    desc: "Early assessment and therapy to build strong foundations for future growth.",
  },
];

// Conditions we treat - comprehensive to compete with specialized clinics
export const conditions = [
  "Speech & Language Delays",
  "Autism Spectrum Disorder (ASD)",
  "ADHD & Attention Challenges",
  "Sensory Processing Disorder",
  "Learning Disabilities (Dyslexia, Dysgraphia)",
  "Cerebral Palsy & Motor Disorders",
  "Down Syndrome",
  "Childhood Apraxia of Speech",
  "Stuttering / Fluency Disorders",
  "Feeding & Swallowing Difficulties (Dysphagia)",
  "Hearing Loss & Auditory Processing",
  "Global Developmental Delay",
  "Behavioral Challenges",
  "Social Communication Difficulties",
  "Articulation & Phonological Disorders",
];

// Blog / Educational content - modern, parent-focused, better than competitors
export const blogPosts = [
  {
    slug: "early-intervention-speech-therapy",
    title: "Why Early Intervention for Speech Delays Changes Everything",
    excerpt: "Research shows starting speech therapy before age 3 leads to dramatically better outcomes. Here’s what parents in Bhilwara need to know.",
    date: "June 10, 2026",
    category: "Speech Therapy",
    readTime: "7 min",
    content: "If your toddler is not using words by 18 months or phrases by 24 months, early action is key. At Bright Steps we combine play-based speech sessions with parent coaching so progress continues at home. Families report major gains in confidence and vocabulary within 8–12 weeks of consistent therapy.",
  },
  {
    slug: "what-to-expect-aba-therapy",
    title: "What Parents Should Really Expect from ABA Therapy",
    excerpt: "ABA is not one-size-fits-all. Here’s how we make it compassionate, play-based, and effective for Indian families.",
    date: "May 28, 2026",
    category: "ABA & Behavior",
    readTime: "6 min",
    content: "Many parents worry ABA will be rigid or robotic. Our approach focuses on naturalistic teaching, motivation, and real-life skills. We involve the entire family and track data transparently. Progress in social engagement, following routines, and reducing meltdowns is typically seen in the first 2–3 months.",
  },
  {
    slug: "newborn-hearing-screening-bhilwara",
    title: "Newborn Hearing Screening: Don’t Wait for ‘Wait and See’",
    excerpt: "Hearing loss is the most common congenital condition. Early screening + intervention prevents language delays. What every new parent should know.",
    date: "May 12, 2026",
    category: "Hearing & Audiology",
    readTime: "5 min",
    content: "Our newborn hearing screening uses OAE and if needed BERA testing. A ‘refer’ result does not mean permanent loss — it means follow-up is critical. We guide families through diagnostics, counseling, and next steps including hearing aids or cochlear implant pathways if required.",
  },
  {
    slug: "sensory-processing-home-strategies",
    title: "Simple Sensory Strategies You Can Use at Home Today",
    excerpt: "Practical, low-cost ways to help children with sensory issues regulate and participate in daily life.",
    date: "April 22, 2026",
    category: "Occupational Therapy",
    readTime: "8 min",
    content: "Heavy work activities, visual schedules, and a calm-down corner can make a huge difference. Our OT team shares their top 10 home strategies used successfully with 100s of families. Combine these with professional sessions for best results.",
  },
];
