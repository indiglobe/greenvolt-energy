import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Coins,
  Droplets,
  FileCheck,
  Handshake,
  HardHat,
  House,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Target,
  TrendingDown,
  Users,
  Zap,
} from "lucide-react";
import type { LucideProps } from "lucide-react";
import { PLATFORM_EMAIL, PLATFORM_PHONE_NO } from "./const";

const SOLAR_SOLUTIONS = [
  {
    id: "01",
    number: "01",
    category: "RESIDENTIAL SOLAR",
    title: "Residential Rooftop Solar",
    description:
      "Make your home more energy-conscious with residential rooftop solar solutions. Harness sunlight to generate clean electricity, reduce dependence on conventional power sources and explore the potential for long-term energy savings.",
    features: [
      "Solar Solutions for Homes",
      "Rooftop Solar Systems",
      "Clean Electricity Generation",
    ],
    icon: House,
    image: "/images/projects/proj-01.jpg",
  },
  {
    id: "02",
    number: "02",
    category: "CORPORATE & INDUSTRIAL SOLAR",
    title: "Corporate & Industrial Rooftop Solar",
    description:
      "Transform available rooftop space into an opportunity for solar energy generation. Our corporate and industrial solar solutions address the energy requirements of commercial buildings, businesses and industrial facilities.",
    features: [
      "Commercial Rooftop Solar",
      "Industrial Solar Solutions",
      "Business Energy Requirements",
    ],
    icon: Building2,
    image: "/images/projects/proj-02.jpg",
  },
  {
    id: "03",
    number: "03",
    category: "AGRICULTURAL SOLAR",
    title: "Solar Water Pump",
    description:
      "Use the power of sunlight to meet water-pumping requirements. Solar-powered pumping solutions offer an alternative energy source for agricultural irrigation and other applications where water access is essential.",
    features: [
      "Solar-Powered Water Pumping",
      "Agricultural Irrigation",
      "Alternative Energy Source",
    ],
    icon: Droplets,
    image: "/images/projects/proj-03.jpg",
  },
  {
    id: "04",
    number: "04",
    category: "RURAL ENERGY SOLUTIONS",
    title: "Solar For Rural Energy Access",
    description:
      "Bring renewable energy opportunities closer to rural communities. Solar solutions can support energy access in areas where conventional electricity infrastructure may be limited.",
    features: [
      "Rural Energy Access",
      "Renewable Energy Solutions",
      "Community Energy Requirements",
    ],
    icon: Sun,
    image: "/images/projects/proj-04.jpg",
  },
] satisfies {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  category: string;
  number: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const INSTALLATION_SERVICES = [
  {
    id: "01",
    title: "Residential Solar Installation",
    description:
      "Solar rooftop installation solutions for homes, helping homeowners harness sunlight to generate clean electricity for their everyday energy requirements.",
    icon: House,
    image: "/images/projects/proj-01.jpg",
    features: [
      "Residential Rooftop Setup",
      "Solar System Installation",
      "Home Energy Requirements",
    ],
  },
  {
    id: "02",
    title: "Corporate & Industrial Installation",
    description:
      "Solar installation solutions for commercial buildings and industrial facilities, making productive use of available rooftop space for solar energy generation.",
    icon: Building2,
    image: "/images/projects/proj-02.jpg",
    features: [
      "Commercial Rooftop Installation",
      "Industrial Solar Setup",
      "Business Energy Requirements",
    ],
  },
  {
    id: "03",
    title: "Solar Water Pump Installation",
    description:
      "Installation of solar-powered water pumping systems for agricultural irrigation and other water requirements, using sunlight as an energy source.",
    icon: Droplets,
    image: "/images/projects/proj-03.jpg",
    features: [
      "Solar Pump Setup",
      "Agricultural Applications",
      "Water Pumping Requirements",
    ],
  },
  {
    id: "04",
    title: "Rural Solar Installation",
    description:
      "Solar installation solutions designed around rural energy requirements, supporting access to renewable electricity in communities with limited conventional power access.",
    icon: Sun,
    image: "/images/projects/proj-04.jpg",
    features: [
      "Rural Solar Solutions",
      "Clean Energy Access",
      "Community Energy Needs",
    ],
  },
] satisfies {
  id: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  image: string;
  features: string[];
}[];

const INSTALLATION_STEPS = [
  {
    id: "01",
    title: "Requirement Understanding",
    description:
      "Understand the customer's energy requirements, location and intended solar application.",
    icon: ClipboardCheck,
  },
  {
    id: "02",
    title: "Solution Planning",
    description:
      "Identify a suitable solar solution based on the project requirements and application.",
    icon: Settings,
  },
  {
    id: "03",
    title: "System Installation",
    description:
      "Carry out the solar system installation according to the selected solution and project requirements.",
    icon: HardHat,
  },
  {
    id: "04",
    title: "Installation Completion",
    description:
      "Complete the installation process and review the system setup.",
    icon: CheckCircle2,
  },
] satisfies {
  id: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Initial Enquiry",
    description:
      "Get in touch with Green Volt Energy and share your solar energy requirements, location and intended application.",
    icon: ClipboardList,
    label: "GET IN TOUCH",
  },
  {
    id: "02",
    title: "Requirement Assessment",
    description:
      "We understand your energy needs and consider relevant details about your property, facility or application.",
    icon: Search,
    label: "UNDERSTAND YOUR NEEDS",
  },
  {
    id: "03",
    title: "Solution Selection",
    description:
      "Identify a suitable solar solution based on your requirements, whether residential, industrial, agricultural or rural.",
    icon: Lightbulb,
    label: "FIND THE RIGHT SOLUTION",
  },
  {
    id: "04",
    title: "Proposal & Planning",
    description:
      "Discuss the proposed solution, relevant system specifications, project requirements and installation details.",
    icon: FileCheck,
    label: "PLAN THE PROJECT",
  },
  {
    id: "05",
    title: "Solar Installation",
    description:
      "Proceed with the installation of the selected solar system according to the agreed project requirements.",
    icon: HardHat,
    label: "BRING IT TO LIFE",
  },
  {
    id: "06",
    title: "Installation Completion",
    description:
      "Complete the installation process and review the installed solar system setup.",
    icon: CheckCircle2,
    label: "PROJECT COMPLETION",
  },
] satisfies {
  id: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  label: string;
}[];

const HERO_SLIDES = [
  {
    id: "01",
    label: "RESIDENTIAL SOLAR SOLUTIONS",
    title: "Power Your Home With",
    highlight: "Clean Solar Energy.",
    description:
      "Make the most of sunlight with residential rooftop solar solutions. Move towards cleaner electricity and reduce your dependence on conventional power.",
    image: "/images/projects/proj-01.jpg",
    imageAlt: "Residential rooftop with solar panels under sunlight",
  },
  {
    id: "02",
    label: "CORPORATE & INDUSTRIAL SOLAR",
    title: "Smarter Energy For",
    highlight: "Businesses & Industries.",
    description:
      "Turn unused rooftop space into an energy-generating asset with solar solutions designed for commercial buildings and industrial facilities.",
    image: "/images/projects/proj-02.jpg",
    imageAlt: "Large industrial rooftop covered with solar panels",
  },
  {
    id: "03",
    label: "SOLAR WATER PUMP",
    title: "Harness Solar Power For",
    highlight: "Reliable Water Access.",
    description:
      "Explore solar-powered water pumping solutions for agricultural irrigation and other water requirements.",
    image: "/images/projects/proj-03.jpg",
    imageAlt: "Solar-powered water pumping system in an agricultural field",
  },
  {
    id: "04",
    label: "RURAL ENERGY ACCESS",
    title: "Bringing Clean Energy",
    highlight: "Closer To Everyone.",
    description:
      "Support a brighter future for rural communities with practical solar energy solutions that help improve access to clean and renewable power.",
    image: "/images/projects/proj-04.jpg",
    imageAlt: "Solar energy installation supporting a rural community",
  },
] satisfies {
  id: string;
  label: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
}[];

const ABOUT_HIGHLIGHTS = [
  "Customized Solar Energy Solutions",
  "Professional Installation & Support",
  "Reliable and Efficient Solar Systems",
] satisfies string[];

const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Solutions For Every Need",
    description:
      "From residential rooftops and industrial facilities to solar water pumps and rural energy access, we offer solutions for diverse energy requirements.",
    icon: Sun,
  },
  {
    number: "02",
    title: "Clean & Sustainable Energy",
    description:
      "Embrace renewable solar energy, reduce dependence on conventional electricity and contribute towards a cleaner environment.",
    icon: Leaf,
  },
  {
    number: "03",
    title: "Energy Cost Savings",
    description:
      "Make the most of available sunlight and explore opportunities to reduce your electricity expenses through solar power.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Customer-Focused Approach",
    description:
      "We focus on understanding your energy requirements and helping you find suitable solar solutions for your home, business or community.",
    icon: Handshake,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const RECENT_PROJECTS = [
  {
    id: "project-01",
    number: "01",
    title: "Residential Rooftop Solar Installation",
    category: "Residential Solar",
    location: "Kolkata, West Bengal",
    capacity: "5 kW",
    image: "/images/projects/proj-01.jpg",
    description:
      "A rooftop solar installation designed to help a household generate clean electricity and reduce dependence on conventional power.",
  },
  {
    id: "project-02",
    number: "02",
    title: "Commercial Rooftop Solar Project",
    category: "Commercial Solar",
    location: "Howrah, West Bengal",
    capacity: "25 kW",
    image: "/images/projects/proj-02.jpg",
    description:
      "A commercial solar power solution designed to support business energy requirements through renewable electricity.",
  },
  {
    id: "project-03",
    number: "03",
    title: "Agricultural Solar Water Pump",
    category: "Solar Water Pump",
    location: "West Bengal, India",
    capacity: "5 HP",
    image: "/images/projects/proj-03.jpg",
    description:
      "A solar-powered water pumping solution designed to support agricultural irrigation requirements.",
  },
] satisfies {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  capacity: string;
  image: string;
  description: string;
}[];

const SOLAR_BENEFITS = [
  {
    id: "01",
    title: "Reduced Electricity Bills",
    description:
      "Generate your own electricity from sunlight and reduce your dependence on conventional grid power.",
    icon: Coins,
  },
  {
    id: "02",
    title: "Clean & Renewable Energy",
    description:
      "Harness the power of the sun, a renewable energy source that helps reduce environmental impact.",
    icon: Leaf,
  },
  {
    id: "03",
    title: "Long-Term Savings",
    description:
      "Make a smart investment in solar energy and enjoy the potential for long-term savings on electricity expenses.",
    icon: TrendingDown,
  },
  {
    id: "04",
    title: "Greater Energy Independence",
    description:
      "Generate electricity closer to where it is needed and reduce your reliance on conventional energy sources.",
    icon: Zap,
  },
  {
    id: "05",
    title: "Environmentally Friendly",
    description:
      "Choose a cleaner energy alternative that supports environmental sustainability and a greener future.",
    icon: ShieldCheck,
  },
  {
    id: "06",
    title: "Versatile Applications",
    description:
      "From residential and industrial rooftops to agricultural water pumping and rural energy access, solar offers solutions for diverse energy needs.",
    icon: Sun,
  },
] satisfies {
  id: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const TESTIMONIALS = [
  {
    id: "01",
    name: "Customer Name",
    designation: "Residential Solar Customer",
    location: "Kolkata, West Bengal",
    rating: 5,
    message:
      "Add your customer's genuine feedback about their experience with Green Volt Energy and their residential rooftop solar solution.",
  },
  {
    id: "02",
    name: "Customer Name",
    designation: "Business Customer",
    location: "Howrah, West Bengal",
    rating: 5,
    message:
      "Add an authentic review from a business or industrial customer describing their solar energy requirements and experience.",
  },
  {
    id: "03",
    name: "Customer Name",
    designation: "Solar Water Pump Customer",
    location: "West Bengal, India",
    rating: 5,
    message:
      "Add genuine feedback from a customer who has chosen a solar water pumping solution for their agricultural or water requirements.",
  },
] satisfies {
  id: string;
  name: string;
  designation: string;
  location: string;
  rating: number;
  message: string;
}[];

const FAQ_ITEMS = [
  {
    id: "01",
    question: "What is solar energy and how does it work?",
    answer:
      "Solar energy is electricity generated by converting sunlight into usable power through solar panels. It provides a renewable source of energy for residential, commercial, industrial and agricultural applications.",
  },
  {
    id: "02",
    question: "What types of solar solutions does Green Volt Energy offer?",
    answer:
      "Green Volt Energy offers four categories of solar solutions: residential rooftop solar, corporate and industrial rooftop solar, solar water pumps, and solar solutions for rural energy access.",
  },
  {
    id: "03",
    question: "Can I use solar panels for my home?",
    answer:
      "Yes. Residential rooftop solar solutions allow homeowners to use available rooftop space to generate electricity from sunlight and reduce their dependence on conventional grid power.",
  },
  {
    id: "04",
    question: "Are solar solutions suitable for businesses and industries?",
    answer:
      "Yes. Corporate and industrial rooftop solar solutions can help businesses make use of available rooftop space to generate electricity and potentially reduce their energy expenses.",
  },
  {
    id: "05",
    question: "What is a solar water pump?",
    answer:
      "A solar water pump uses electricity generated from solar energy to pump water. It can be used for agricultural irrigation and other water-pumping requirements.",
  },
  {
    id: "06",
    question: "Can solar energy be used in rural areas?",
    answer:
      "Yes. Solar energy solutions can support rural energy access, particularly in communities and locations where access to conventional electricity is limited.",
  },
  {
    id: "07",
    question: "Can solar energy help reduce electricity bills?",
    answer:
      "Solar energy can reduce the amount of electricity you need to purchase from the grid. Your potential savings depend on factors such as system capacity, energy consumption, sunlight availability and applicable electricity tariffs.",
  },
  {
    id: "08",
    question: "How can I find the right solar solution for my needs?",
    answer:
      "You can contact Green Volt Energy and share your requirements, location and intended application. This will help identify which of our solar solution categories is appropriate for your needs.",
  },
] satisfies {
  id: string;
  question: string;
  answer: string;
}[];

const COMPANY_SOLUTIONS = [
  {
    number: "01",
    title: "Residential Rooftop Solar",
    description: "Solar energy solutions for residential properties.",
    icon: House,
  },
  {
    number: "02",
    title: "Corporate & Industrial Solar",
    description: "Rooftop solar solutions for businesses and industries.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Solar Water Pump",
    description: "Solar-powered water pumping for agricultural needs.",
    icon: Droplets,
  },
  {
    number: "04",
    title: "Rural Energy Access",
    description: "Solar solutions supporting energy access in rural areas.",
    icon: Sun,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const STORY_MILESTONES = [
  {
    number: "01",
    title: "A Vision for Clean Energy",
    description:
      "A belief in the potential of solar energy to create a cleaner and more sustainable future.",
    icon: Sun,
  },
  {
    number: "02",
    title: "Solutions for Different Needs",
    description:
      "Expanding the focus across residential, corporate, industrial, agricultural and rural energy requirements.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Towards a Brighter Future",
    description:
      "Working towards making renewable solar energy a practical choice for more people and communities.",
    icon: Leaf,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const CORE_VALUES = [
  {
    number: "01",
    title: "Sustainability",
    description:
      "Promoting renewable energy choices that contribute to a cleaner and greener environment.",
    icon: Leaf,
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "Encouraging smarter ways to harness solar energy for different applications and requirements.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Accessibility",
    description:
      "Supporting wider access to solar energy across residential, industrial, agricultural and rural sectors.",
    icon: Sun,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Solutions For Diverse Needs",
    description:
      "From residential rooftops to large industrial facilities, agricultural water pumping and rural energy access, our solutions address different energy requirements.",
    icon: Target,
  },
  {
    number: "02",
    title: "Focused Solar Offerings",
    description:
      "Our focus is entirely on solar energy solutions, helping customers explore renewable energy options suited to their specific applications.",
    icon: Sun,
  },
  {
    number: "03",
    title: "Residential To Industrial",
    description:
      "We cater to a wide range of energy applications, including homes, corporate buildings and industrial facilities.",
    icon: Building2,
  },
  {
    number: "04",
    title: "Agriculture-Oriented Solutions",
    description:
      "Our solar water pump solutions offer an alternative approach to meeting agricultural irrigation and other water-pumping requirements.",
    icon: Droplets,
  },
  {
    number: "05",
    title: "Rural Energy Focus",
    description:
      "We recognise the importance of clean energy access in rural areas and include rural energy solutions among our core offerings.",
    icon: Users,
  },
  {
    number: "06",
    title: "Sustainability At Heart",
    description:
      "We believe solar energy can contribute to a cleaner environment and a more sustainable way of meeting everyday energy needs.",
    icon: Leaf,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const COMMITMENTS = [
  {
    number: "01",
    title: "Commitment to Clean Energy",
    description:
      "We believe in the potential of renewable solar energy to support a cleaner environment and a more sustainable future.",
    icon: Leaf,
  },
  {
    number: "02",
    title: "Understanding Customer Needs",
    description:
      "Every energy requirement is different. We aim to understand individual needs and help identify suitable solar solution options.",
    icon: Handshake,
  },
  {
    number: "03",
    title: "Practical Solar Solutions",
    description:
      "Our offerings address different applications, including residential rooftops, industrial facilities, agricultural water pumping and rural energy access.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Responsible Energy Choices",
    description:
      "We encourage informed decisions about solar energy and its potential benefits for homes, businesses and communities.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "A Sustainable Approach",
    description:
      "We support the transition towards renewable energy and believe that small steps towards clean power can contribute to meaningful change.",
    icon: Sun,
  },
  {
    number: "06",
    title: "Focused on Your Requirements",
    description:
      "Whether the requirement is residential, corporate, industrial, agricultural or rural, we keep the intended application at the centre of our approach.",
    icon: BadgeCheck,
  },
] satisfies {
  number: string;
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
}[];

const PROJECT_FILTERS = [
  "All Projects",
  "Residential",
  "Commercial & Industrial",
  "Solar Water Pump",
  "Rural Solar",
] as const;

const PROJECT_STATISTICS = [
  {
    id: "total-projects",
    value: "00+",
    label: "Projects Completed",
    description: "Solar installations across different sectors",
    icon: BriefcaseBusiness,
  },
  {
    id: "installed-capacity",
    value: "00+ kW",
    label: "Installed Solar Capacity",
    description: "Combined capacity of completed installations",
    icon: Zap,
  },
  {
    id: "locations",
    value: "00+",
    label: "Locations Served",
    description: "Communities and locations reached through solar",
    icon: MapPin,
  },
  {
    id: "sectors",
    value: "04",
    label: "Solution Categories",
    description: "Residential, industrial, water pump and rural solar",
    icon: Building2,
  },
];

type ProjectCategory = (typeof PROJECT_FILTERS)[number];

type Project = {
  id: number;
  title: string;
  category: Exclude<ProjectCategory, "All Projects">;
  location: string;
  capacity: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Residential Rooftop Solar Installation",
    category: "Residential",
    location: "Project Location",
    capacity: "00 kW",
    image: "/images/projects/proj-01.jpg",
  },
  {
    id: 2,
    title: "Industrial Rooftop Solar Installation",
    category: "Commercial & Industrial",
    location: "Project Location",
    capacity: "00 kW",
    image: "/images/projects/proj-02.jpg",
  },
  {
    id: 3,
    title: "Solar Water Pump Installation",
    category: "Solar Water Pump",
    location: "Project Location",
    capacity: "00 HP",
    image: "/images/projects/proj-03.jpg",
  },
  {
    id: 4,
    title: "Residential Solar Power System",
    category: "Residential",
    location: "Project Location",
    capacity: "00 kW",
    image: "/images/projects/proj-04.jpg",
  },
  {
    id: 5,
    title: "Rural Solar Energy Installation",
    category: "Rural Solar",
    location: "Project Location",
    capacity: "00 kW",
    image: "/images/projects/proj-05.jpg",
  },
  {
    id: 6,
    title: "Commercial Solar Power Project",
    category: "Commercial & Industrial",
    location: "Project Location",
    capacity: "00 kW",
    image: "/images/projects/proj-06.jpg",
  },
];

const PROJECT_HIGHLIGHTS = [
  {
    icon: Building2,
    label: "Residential",
    description: "Rooftop solar installations",
  },
  {
    icon: BriefcaseBusiness,
    label: "Commercial & Industrial",
    description: "Large-scale solar solutions",
  },
  {
    icon: Zap,
    label: "Solar for Communities",
    description: "Water pumps and rural energy",
  },
];

const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: "Call Us",
    value: `+91${PLATFORM_PHONE_NO}`,
    description: "Speak with our team",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: `${PLATFORM_EMAIL}`,
    description: "Send us your enquiry",
  },
  {
    icon: Clock,
    label: "Business Enquiries",
    value: "We're Here to Help",
    description: "Discuss your solar requirements",
  },
];



export {
  //

  SOLAR_SOLUTIONS,
  INSTALLATION_SERVICES,
  INSTALLATION_STEPS,
  WHY_CHOOSE_US,
  PROCESS_STEPS,
  HERO_SLIDES,
  ABOUT_HIGHLIGHTS,
  FAQ_ITEMS,
  TESTIMONIALS,
  SOLAR_BENEFITS,
  RECENT_PROJECTS,
  COMPANY_SOLUTIONS,
  COMMITMENTS,
  DIFFERENTIATORS,
  CORE_VALUES,
  STORY_MILESTONES,
  PROJECTS,
  PROJECT_FILTERS,
  PROJECT_STATISTICS,
  PROJECT_HIGHLIGHTS,
  CONTACT_DETAILS,
};

export type { Project, ProjectCategory };
