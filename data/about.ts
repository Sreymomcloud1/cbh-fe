import {
  Building2, Globe, Users, Award,
  Target, Heart, TrendingUp
} from "lucide-react";

export const FOUNDERS = [
  {
    initials: "SK",
    name: "Chea Sreymom",
    title: "Co-Founder & CEO",
    bio: "Sophea is an ICT student who love startup with project managment and website development",
    linkedin: "#",
    twitter: "#",
    email: "sreymomchea9988@gmail.com",
    bg: "bg-orange-100 text-orange-700",
    facts: ["Ex-Goldman Sachs Southeast Asia", "Led 80+ startup investments", "Forbes 30 Under 30 Asia 2022"],
  },
  {
    initials: "DR",
    name: "Srey Toch",
    title: "CTO",
    bio: "She is an ICT working in marketing field, and also very interested in support startup ecosystem.",
    linkedin: "#",
    twitter: "#",
    email: "dara@cbh.com",
    bg: "bg-blue-100 text-blue-700",
    facts: ["Ex-Grab & Wave Money", "Keynote speaker at ASEAN Tech Summit", "Open-source contributor with 8k+ GitHub stars"],
  },
];

export const STATS = [
  { label: "Startups Listed", value: "200+", icon: Building2 },
  { label: "Countries Reached", value: "24", icon: Globe },
  { label: "Connections Made", value: "500+", icon: Users },
  { label: "Success Stories", value: "80+", icon: Award },
];

export const VALUES = [
  {
    title: "Trust First",
    desc: "Every startup on CBH is manually reviewed...",
    icon: Award,
    color: "text-amber-600 bg-amber-50 border-amber-200",
  },
  {
    title: "Impact Over Volume",
    desc: "We prioritize quality connections...",
    icon: Target,
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  {
    title: "Cambodia First",
    desc: "We are proud Cambodians...",
    icon: Heart,
    color: "text-rose-600 bg-rose-50 border-rose-200",
  },
  {
    title: "Growth Mindset",
    desc: "We are constantly iterating...",
    icon: TrendingUp,
    color: "text-blue-600 bg-blue-50 border-blue-200",
  },
];