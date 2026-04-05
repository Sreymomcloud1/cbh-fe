import type {
  Startup,
  InboxItem,
  BusinessSubmission,
  Category,
  Testimonial,
  PricingPlan,
} from "../types";

// ─── Startups ─────────────────────────────────────────────────────────────────
// verified: true  → KhmerTech, Angkor Foods, Mekong Health
// verified: false → EduKhmer, CambodiaFinPay, Khmer Harvest (pending)

export const STARTUPS: Startup[] = [
  { id:"khmer-tech", name:"KhmerTech Solutions", tagline:"Powering digital transformation across Southeast Asia", description:"KhmerTech Solutions is a leading software development company based in Phnom Penh, specializing in custom enterprise software, mobile applications, and cloud infrastructure. We've helped over 50 businesses modernize their operations since 2019.", industry:"Technology", fundingStage:"Series A", location:"Phnom Penh, Cambodia", verified:true, logo:"KT", services:["Custom Software Development","Mobile App Development","Cloud Migration","API Integration","IT Consulting","UI/UX Design"], team:[{name:"Sophea Mao",role:"CEO & Co-Founder",image:"SM"},{name:"Dara Pich",role:"CTO",image:"DP"},{name:"Lina Chan",role:"Head of Design",image:"LC"}], founded:"2019", employees:"45-60", website:"https://khmertech.kh" },
  { id:"angkor-foods", name:"Angkor Foods Co.", tagline:"Bringing authentic Cambodian flavors to the world", description:"Angkor Foods is an artisan food and beverage company that sources traditional Cambodian ingredients and produces premium packaged products for both local and international markets.", industry:"Food & Beverage", fundingStage:"Seed", location:"Siem Reap, Cambodia", verified:true, logo:"AF", services:["Artisan Food Production","Export Consulting","Private Labeling","Retail Distribution"], team:[{name:"Ratanak Sok",role:"Founder & CEO",image:"RS"},{name:"Maly Vong",role:"Head of Operations",image:"MV"}], founded:"2021", employees:"15-25", website:"https://angkorfoods.com" },
  { id:"edukhmer", name:"EduKhmer", tagline:"Quality education accessible to every Cambodian student", description:"EduKhmer is an EdTech startup building Cambodia's most comprehensive online learning platform. We offer courses in coding, business, languages, and professional skills — all in Khmer and English.", industry:"Education", fundingStage:"Pre-Seed", location:"Phnom Penh, Cambodia", verified:false, logo:"EK", services:["Online Courses","Corporate Training","Certification Programs","Live Tutoring"], team:[{name:"Chanda Heng",role:"CEO",image:"CH"},{name:"Piseth Lim",role:"Head of Content",image:"PL"},{name:"Sreyla Noun",role:"Head of Marketing",image:"SN"}], founded:"2022", employees:"8-15", website:"https://edukhmer.io" },
  { id:"cambodia-finpay", name:"CambodiaFinPay", tagline:"Modern payment infrastructure for growing businesses", description:"CambodiaFinPay builds payment APIs and embedded finance solutions for Cambodian and regional businesses. We simplify multi-currency transactions, lending infrastructure, and financial reporting for SMEs.", industry:"Finance", fundingStage:"Series B", location:"Phnom Penh, Cambodia", verified:false, logo:"CF", services:["Payment Gateway","Multi-Currency Wallets","Lending API","Financial Dashboards","Compliance Tools"], team:[{name:"Veasna Keo",role:"CEO & Co-Founder",image:"VK"},{name:"Thida Roth",role:"CFO",image:"TR"},{name:"Borey Im",role:"CTO",image:"BI"}], founded:"2018", employees:"80-120", website:"https://finpay.com.kh" },
  { id:"mekong-health", name:"Mekong Health", tagline:"Telehealth and diagnostics for underserved communities", description:"Mekong Health connects patients in rural Cambodia with licensed doctors through its telehealth platform. We also partner with local clinics to provide affordable diagnostic testing and preventive care programs.", industry:"Healthcare", fundingStage:"Bootstrapped", location:"Battambang, Cambodia", verified:true, logo:"MH", services:["Telehealth Consultations","Diagnostic Testing","Preventive Care Programs","Clinic Partnerships"], team:[{name:"Sokha Ean",role:"Founder & CMO",image:"SE"},{name:"Dr. Panha Ros",role:"Medical Director",image:"PR"}], founded:"2020", employees:"20-30", website:"https://mekonghealth.kh" },
  { id:"khmer-harvest", name:"Khmer Harvest", tagline:"Connecting farmers to markets through smart agritech", description:"Khmer Harvest is an agritech platform that uses IoT sensors, weather data, and AI to help Cambodian farmers optimize crop yield. Our marketplace directly links farmers to retailers and exporters, cutting out middlemen.", industry:"Agriculture", fundingStage:"Growth", location:"Kampong Cham, Cambodia", verified:false, logo:"KH", services:["IoT Farm Monitoring","Crop Advisory AI","Direct-to-Market Sales","Supply Chain Logistics"], team:[{name:"Monyrath Chhun",role:"CEO",image:"MC"},{name:"Dalin Phon",role:"Head of Agronomy",image:"DP"},{name:"Kagna Yem",role:"Head of Engineering",image:"KY"}], founded:"2020", employees:"30-45", website:"https://khmerharvest.com" },
];

// ─── Inbox Items ──────────────────────────────────────────────────────────────
export const INBOX_ITEMS: InboxItem[] = [
  { id:"msg-001", type:"received", from:{name:"James Wong",company:"Nexus Capital",avatar:"JW"}, to:{name:"Sophea Mao",company:"KhmerTech Solutions",avatar:"SM"}, purpose:"Invest", status:"New", date:"2025-03-08", subject:"Investment Interest in KhmerTech", message:"Hi Sophea, I came across your profile on CBH and I'm very impressed by KhmerTech's growth trajectory. We at Nexus Capital are actively looking to invest in Southeast Asian tech companies. Would love to schedule a call to discuss potential investment opportunities.", role:"startup" },
  { id:"msg-002", type:"received", from:{name:"Sarah Chen",company:"Pacific Retail Group",avatar:"SC"}, to:{name:"Ratanak Sok",company:"Angkor Foods Co.",avatar:"RS"}, purpose:"Become Customer", status:"Reviewed", date:"2025-03-06", subject:"Partnership Inquiry — Premium Food Distribution", message:"Hello, we operate a chain of specialty food stores across Hong Kong and Singapore. Angkor Foods looks like a perfect fit. Can we discuss terms?", role:"startup" },
  { id:"msg-003", type:"sent", from:{name:"David Nguyen",company:"TechVentures Asia",avatar:"DN"}, to:{name:"Chanda Heng",company:"EduKhmer",avatar:"CH"}, purpose:"Collaborate", status:"Pending", date:"2025-03-05", subject:"Collaboration on Corporate Training Content", message:"Hi Chanda, we're building a corporate learning platform and think EduKhmer's content library would be an incredible complement to our offering. We'd love to explore a white-label content partnership.", role:"customer" },
  { id:"msg-004", type:"received", from:{name:"Anna Perez",company:"HealthBridge Fund",avatar:"AP"}, to:{name:"Sokha Ean",company:"Mekong Health",avatar:"SE"}, purpose:"Invest", status:"Responded", date:"2025-03-03", subject:"Seed Funding for Mekong Health", message:"Hello Sokha, HealthBridge Fund focuses exclusively on impact healthcare investments in emerging markets. We'd like to explore a seed-stage investment of $250K–$500K.", role:"startup" },
  { id:"msg-005", type:"update", from:{name:"CBH Platform",company:"Cambodia Business Hub",avatar:"CB"}, to:{name:"User",company:"",avatar:"US"}, purpose:"Platform Update", status:"New", date:"2025-03-01", subject:"New Feature: Analytics Dashboard", message:"We've launched a brand new Analytics Dashboard for all Pro members. You can now track profile views, connection trends, and request conversion rates in real-time. Log in to explore the new features.", role:"both" },
  { id:"msg-006", type:"sent", from:{name:"Michael Tan",company:"AgriGrow Ventures",avatar:"MT"}, to:{name:"Monyrath Chhun",company:"Khmer Harvest",avatar:"MC"}, purpose:"Invest", status:"New", date:"2025-02-28", subject:"Agri Investment Opportunity", message:"Hi Monyrath, we're an agri-focused venture fund and have been tracking Khmer Harvest's progress. Your IoT approach to crop monitoring is exactly what we look for.", role:"customer" },
  { id:"msg-007", type:"received", from:{name:"Emily Rao",company:"EduInvest Partners",avatar:"ER"}, to:{name:"Chanda Heng",company:"EduKhmer",avatar:"CH"}, purpose:"Collaborate", status:"New", date:"2025-02-25", subject:"EdTech Collaboration in Southeast Asia", message:"Dear EduKhmer team, we run an EdTech accelerator focused on ASEAN markets. We'd love to feature EduKhmer in our next cohort and provide mentorship, network access, and growth capital.", role:"startup" },
  { id:"msg-008", type:"update", from:{name:"CBH Platform",company:"Cambodia Business Hub",avatar:"CB"}, to:{name:"User",company:"",avatar:"US"}, purpose:"Platform Update", status:"Reviewed", date:"2025-02-20", subject:"Your profile has been verified ✓", message:"Congratulations! Your business profile has been reviewed and verified by the CBH team. A verified badge will now appear on your public profile, increasing trust and connection rates.", role:"both" },
];

// ─── Admin Submissions ────────────────────────────────────────────────────────
// 3 Approved, 3 Pending

export const SUBMISSIONS: BusinessSubmission[] = [
  { id:"sub-001", businessName:"KhmerTech Solutions", ownerName:"Sophea Mao", ownerEmail:"sophea@khmertech.kh", phone:"+855 12 345 678", industry:"Technology", fundingStage:"Series A", location:"Phnom Penh", tagline:"Powering digital transformation across Southeast Asia", description:"Leading software development company based in Phnom Penh.", website:"https://khmertech.kh", documents:["business_registration.pdf","id_document.pdf"], registeredAt:"2025-01-15", verificationStatus:"Approved", verifiedAt:"2025-01-18", logo:"KT" },
  { id:"sub-002", businessName:"Angkor Foods Co.", ownerName:"Ratanak Sok", ownerEmail:"ratanak@angkorfoods.com", phone:"+855 17 654 321", industry:"Food & Beverage", fundingStage:"Seed", location:"Siem Reap", tagline:"Bringing authentic Cambodian flavors to the world", description:"Artisan food and beverage company with traditional ingredients.", website:"https://angkorfoods.com", documents:["business_registration.pdf","food_license.pdf"], registeredAt:"2025-01-20", verificationStatus:"Approved", verifiedAt:"2025-01-22", logo:"AF" },
  { id:"sub-003", businessName:"Mekong Health", ownerName:"Sokha Ean", ownerEmail:"sokha@mekonghealth.kh", phone:"+855 23 445 566", industry:"Healthcare", fundingStage:"Bootstrapped", location:"Battambang", tagline:"Telehealth and diagnostics for underserved communities", description:"Connecting patients with doctors via telehealth platform.", website:"https://mekonghealth.kh", documents:["business_registration.pdf","health_license.pdf"], registeredAt:"2025-02-10", verificationStatus:"Approved", verifiedAt:"2025-02-13", logo:"MH" },
  { id:"sub-004", businessName:"EduKhmer", ownerName:"Chanda Heng", ownerEmail:"chanda@edukhmer.io", phone:"+855 98 111 222", industry:"Education", fundingStage:"Pre-Seed", location:"Phnom Penh", tagline:"Quality education accessible to every Cambodian student", description:"Online learning platform with courses in Khmer and English.", website:"https://edukhmer.io", documents:["business_registration.pdf"], registeredAt:"2025-02-01", verificationStatus:"Pending", logo:"EK" },
  { id:"sub-005", businessName:"CambodiaFinPay", ownerName:"Veasna Keo", ownerEmail:"veasna@finpay.com.kh", phone:"+855 11 999 888", industry:"Finance", fundingStage:"Series B", location:"Phnom Penh", tagline:"Modern payment infrastructure for growing businesses", description:"Payment APIs and embedded finance solutions.", website:"https://finpay.com.kh", documents:["business_registration.pdf","nbc_license.pdf","id_document.pdf"], registeredAt:"2025-01-10", verificationStatus:"Pending", logo:"CF" },
  { id:"sub-006", businessName:"Khmer Harvest", ownerName:"Monyrath Chhun", ownerEmail:"monyrath@khmerharvest.com", phone:"+855 77 321 654", industry:"Agriculture", fundingStage:"Growth", location:"Kampong Cham", tagline:"Connecting farmers to markets through smart agritech", description:"IoT and AI platform for Cambodian farmers.", website:"https://khmerharvest.com", documents:["business_registration.pdf","id_document.pdf"], registeredAt:"2025-02-15", verificationStatus:"Pending", logo:"KH" },
];

// ─── Categories ───────────────────────────────────────────────────────────────
export const CATEGORIES: Category[] = [
  { name:"Technology", icon:"Monitor", count:42 },
  { name:"Food & Beverage", icon:"UtensilsCrossed", count:28 },
  { name:"Education", icon:"GraduationCap", count:19 },
  { name:"Finance", icon:"Landmark", count:31 },
  { name:"Retail", icon:"ShoppingBag", count:24 },
  { name:"Healthcare", icon:"Heart", count:17 },
  { name:"Agriculture", icon:"Sprout", count:22 },
  { name:"Real Estate", icon:"Building2", count:14 },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote:"CBH connected us with two incredible investors within our first month on the platform. The verified profiles gave us immediate credibility.", name:"Sophea Mao", role:"CEO, KhmerTech Solutions", avatar:"SM" },
  { quote:"As an investor based in Singapore, CBH made it effortless to discover and vet Cambodian startups. The quality of listings is exceptional.", name:"James Wong", role:"Partner, Nexus Capital", avatar:"JW" },
  { quote:"We landed our first international distribution partner through CBH. It's exactly the bridge we needed to reach global buyers.", name:"Ratanak Sok", role:"Founder, Angkor Foods Co.", avatar:"RS" },
];

export const PRICING_PLANS: PricingPlan[] = [
  { name:"Freemium", price:0, period:"mo", features:["Basic startup profile","Up to 3 connection requests/month","Listed in directory","Email support"] },
  { name:"Pro", price:29, period:"mo", popular:true, features:["Full startup profile with media","Unlimited connection requests","Priority placement in directory","Analytics dashboard","Verified badge eligibility","Dedicated account manager"] },
];

export const INDUSTRIES = ["Technology","Food & Beverage","Education","Finance","Retail","Healthcare","Agriculture","Real Estate"];
export const FUNDING_STAGES = ["Pre-Seed","Seed","Series A","Series B","Growth","Bootstrapped"];

// ─── Cambodia Cities ──────────────────────────────────────────────────────────
export const CAMBODIA_CITIES = [
  "Phnom Penh","Siem Reap","Battambang","Kampong Cham",
  "Sihanoukville","Kampot","Kratié","Pursat","Takéo","Prey Veng",
];

// ─── Membership Tiers ─────────────────────────────────────────────────────────
import type { TierInfo } from "../types";

export const MEMBERSHIP_TIERS: TierInfo[] = [
  {
    tier: "basic",
    label: "Basic Member",
    badge: "🔵",
    color: "text-blue-700 bg-blue-50 border-blue-200",
    description: "Registered with ID. Listed in the public directory.",
    unlockedFeatures: ["Public business profile","Up to 3 connection requests/month","Listed in directory"],
  },
  {
    tier: "qualified",
    label: "Qualified Supplier",
    badge: "🌿",
    color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    description: "Eco practices declared and bulk capability enabled.",
    unlockedFeatures: ["Eco badge on profile","Bulk capability listed","Priority search placement","Unlimited connection requests"],
  },
  {
    tier: "verified",
    label: "Verified Business",
    badge: "✅",
    color: "text-green-700 bg-green-50 border-green-200",
    description: "Tax Patent uploaded and admin-approved. Highest trust level.",
    unlockedFeatures: ["Verified badge (green checkmark)","Featured in directory","Access to investor connections","Analytics dashboard"],
  },
  {
    tier: "investment",
    label: "Investment Ready",
    badge: "💰",
    color: "text-amber-700 bg-amber-50 border-amber-200",
    description: "Startup with active investment profile visible to investors.",
    unlockedFeatures: ["Investment profile visible","Funding goal displayed","Investor connection requests","Featured in investment section"],
  },
];

// ─── Eco Practices ────────────────────────────────────────────────────────────
import type { EcoPractice } from "../types";

export const ECO_PRACTICES: EcoPractice[] = [
  { id: "solar",       label: "Solar / Renewable Energy",         points: 20, category: "energy"   },
  { id: "led",         label: "LED Lighting Throughout",           points: 10, category: "energy"   },
  { id: "low-ac",      label: "Energy-Efficient AC Systems",       points: 10, category: "energy"   },
  { id: "no-plastic",  label: "No Single-Use Plastics",            points: 15, category: "waste"    },
  { id: "recycling",   label: "Recycling Programme",               points: 10, category: "waste"    },
  { id: "composting",  label: "Food Waste Composting",             points: 10, category: "waste"    },
  { id: "local",       label: "Local Suppliers (>70%)",            points: 15, category: "sourcing" },
  { id: "organic",     label: "Organic / Sustainable Ingredients", points: 10, category: "sourcing" },
  { id: "fair-trade",  label: "Fair Trade Certified",              points: 10, category: "sourcing" },
  { id: "living-wage", label: "Living Wage for All Staff",         points: 15, category: "social"   },
  { id: "community",   label: "Community Investment Programme",    points: 10, category: "social"   },
  { id: "diversity",   label: "Diversity & Inclusion Policy",      points: 10, category: "social"   },
];

export const ECO_LEVEL_LABELS: Record<string, string> = {
  "none":               "No Eco Badge",
  "basic":              "🌱 Basic Eco",
  "eco-friendly":       "🌿 Eco-Friendly",
  "highly-sustainable": "⭐ Highly Sustainable",
};

export const ECO_LEVEL_COLORS: Record<string, string> = {
  "none":               "text-stone-400 bg-stone-100",
  "basic":              "text-emerald-700 bg-emerald-50",
  "eco-friendly":       "text-green-700 bg-green-100",
  "highly-sustainable": "text-teal-700 bg-teal-100",
};
