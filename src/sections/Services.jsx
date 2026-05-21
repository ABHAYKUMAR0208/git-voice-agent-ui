import React, { useState, useEffect, useRef } from "react";
import PageShell from "../components/layout/PageShell.jsx";

import {
  UtensilsCrossed,
  Car,
  Shirt,
  Wrench,
  BellRing,
  CreditCard,
  Stethoscope,
  Pill,
  Ambulance,
  ClipboardList,
  HeartPulse,
  UserCheck,
  ChefHat,
  ShoppingBag,
  Star,
  CalendarDays,
  Percent,
  Megaphone,
  ShoppingCart,
  Package,
  Truck,
  BarChart2,
  Tag,
  RefreshCw,
  GraduationCap,
  BookOpen,
  Users,
  MonitorSmartphone,
  Award,
  Library,
  Plane,
  MapPin,
  Globe,
  Camera,
  Compass,
  Shield,
} from "lucide-react";


/* ───────────────────────── Industry Data ───────────────────────── */
const INDUSTRIES = [
  {
    id: "hotel",
    label: "Hotel",
    emoji: "🏨",
    gradient: "from-amber-500 to-orange-500",
    glow: "rgba(245,166,35,0.35)",
    accent: "#f5a623",
    badge: "Hospitality",
    headline: "Everything a guest needs,",
    sub: "just a voice command away.",
    description:
      "All requests captured through natural conversation, structured by AI, and stored in HubSpot CRM — the central data source for every action.",
    services: [
      {
        icon: UtensilsCrossed,
        color: "orange",
        title: "Food & Room Service",
        desc: "Guests order meals, snacks, and beverages through natural voice commands. AI captures details and dispatches to the kitchen instantly.",
      },
      {
        icon: Car,
        color: "blue",
        title: "Taxi & Transport",
        desc: "Book airport pickups, city tours, or local rides by simply speaking. Background workers read CRM data and confirm in real-time.",
      },
      {
        icon: Shirt,
        color: "purple",
        title: "Laundry Service",
        desc: "Request laundry pickup, dry cleaning, or express ironing. AI logs garment details and triggers dispatch from HubSpot CRM.",
      },
      {
        icon: Wrench,
        color: "red",
        title: "Maintenance",
        desc: "Report issues like a broken AC or plumbing immediately. System prioritises urgency and routes to the right maintenance queue.",
      },
      {
        icon: BellRing,
        color: "green",
        title: "Front Desk & Concierge",
        desc: "Ask for late checkouts, extra towels, or wake-up calls. Routine questions answered instantly without human intervention.",
      },
      {
        icon: CreditCard,
        color: "cyan",
        title: "Express Checkout",
        desc: "Initiate checkout entirely through voice. System totals the bill, sends a payment link via SMS/email, and marks room vacant.",
      },
    ],
  },

  {
    id: "hospital",
    label: "Hospital",
    emoji: "🏥",
    gradient: "from-rose-500 to-pink-600",
    glow: "rgba(244,63,94,0.35)",
    accent: "#f43f5e",
    badge: "Healthcare",
    headline: "Patient care, powered",
    sub: "by intelligent voice AI.",
    description:
      "From admissions to discharge, every touchpoint is captured by voice AI — reducing staff load and improving patient experience round the clock.",
    services: [
      {
        icon: Stethoscope,
        color: "red",
        title: "Patient Admissions",
        desc: "Voice AI collects patient details, symptoms, and insurance info on arrival — pre-populating EMR and reducing front-desk load.",
      },
      {
        icon: Pill,
        color: "purple",
        title: "Medication Reminders",
        desc: "Automated voice calls remind patients of medication schedules, dosage, and refill dates, reducing missed doses significantly.",
      },
      {
        icon: Ambulance,
        color: "orange",
        title: "Emergency Triage",
        desc: "AI quickly categorises incoming emergency calls by urgency and routes them to the right department in seconds.",
      },
      {
        icon: ClipboardList,
        color: "blue",
        title: "Appointment Scheduling",
        desc: "Book, reschedule, or cancel appointments by voice — synced to the hospital calendar and confirmed via SMS automatically.",
      },
      {
        icon: HeartPulse,
        color: "green",
        title: "Post-Discharge Follow-up",
        desc: "AI calls patients after discharge to check recovery status, flag complications, and update the clinical team proactively.",
      },
      {
        icon: UserCheck,
        color: "cyan",
        title: "Staff Coordination",
        desc: "Route requests to nurses, orderlies, or specialists by voice command — with priority escalation for critical situations.",
      },
    ],
  },

  {
    id: "restaurant",
    label: "Restaurant",
    emoji: "🍽️",
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.35)",
    accent: "#10b981",
    badge: "F&B Industry",
    headline: "Delight every diner,",
    sub: "one voice command at a time.",
    description:
      "From reservations to loyalty rewards, AI voice handles the full dining journey — so your staff can focus on exceptional service.",
    services: [
      {
        icon: ChefHat,
        color: "green",
        title: "Voice Reservations",
        desc: "Customers book tables by calling or using in-app voice. AI checks availability, confirms bookings, and sends reminders automatically.",
      },
      {
        icon: ShoppingBag,
        color: "orange",
        title: "Order Taking",
        desc: "Dine-in or takeaway orders captured by voice, structured in real-time, and sent directly to the kitchen display system.",
      },
      {
        icon: Star,
        color: "purple",
        title: "Loyalty & Rewards",
        desc: "Customers redeem points, check balances, and get personalised offers through a conversational loyalty assistant.",
      },
      {
        icon: CalendarDays,
        color: "blue",
        title: "Event Bookings",
        desc: "Book private dining, birthday packages, or corporate events with AI collecting all preferences and dietary requirements.",
      },
      {
        icon: Percent,
        color: "cyan",
        title: "Promotions & Upsells",
        desc: "AI suggests daily specials, combo deals, and upsells during the ordering conversation based on customer history.",
      },
      {
        icon: Megaphone,
        color: "red",
        title: "Customer Feedback",
        desc: "Post-meal AI calls gather satisfaction ratings and forward complaints to management instantly for rapid resolution.",
      },
    ],
  },

  {
    id: "retail",
    label: "Retail",
    emoji: "🛒",
    gradient: "from-sky-500 to-blue-600",
    glow: "rgba(14,165,233,0.35)",
    accent: "#0ea5e9",
    badge: "Retail & E-commerce",
    headline: "Smarter retail,",
    sub: "driven by voice intelligence.",
    description:
      "AI voice bridges physical and digital retail — handling orders, tracking, returns, and customer support with zero wait times.",
    services: [
      {
        icon: ShoppingCart,
        color: "blue",
        title: "Voice Shopping",
        desc: "Let customers place orders, check stock, or re-order favourites through a natural voice shopping assistant.",
      },
      {
        icon: Package,
        color: "orange",
        title: "Order Tracking",
        desc: "Customers call or message to track orders — AI provides real-time updates from the logistics system instantly.",
      },
      {
        icon: Truck,
        color: "green",
        title: "Delivery Scheduling",
        desc: "Schedule, reschedule, or redirect deliveries by voice — fully synced with logistics partners.",
      },
      {
        icon: BarChart2,
        color: "purple",
        title: "Inventory Alerts",
        desc: "Staff receive proactive voice alerts when stock levels hit reorder thresholds.",
      },
      {
        icon: Tag,
        color: "cyan",
        title: "Promotions & Offers",
        desc: "AI proactively calls opted-in customers with personalised offers based on purchase history.",
      },
      {
        icon: RefreshCw,
        color: "red",
        title: "Returns & Refunds",
        desc: "Handle return requests and initiate refunds through a fully automated voice returns assistant.",
      },
    ],
  },

  {
    id: "education",
    label: "Education",
    emoji: "🎓",
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.35)",
    accent: "#8b5cf6",
    badge: "EdTech",
    headline: "Smarter campuses,",
    sub: "powered by voice AI.",
    description:
      "From admissions queries to fee reminders, AI handles the full student lifecycle.",
    services: [
      {
        icon: GraduationCap,
        color: "purple",
        title: "Admissions Queries",
        desc: "AI answers prospective student questions 24/7 about courses, fees, and eligibility.",
      },
      {
        icon: BookOpen,
        color: "blue",
        title: "Assignment Reminders",
        desc: "Automated reminders for assignments, exams, and campus events.",
      },
      {
        icon: Users,
        color: "green",
        title: "Parent Updates",
        desc: "Keep parents informed about attendance, grades, and school events.",
      },
      {
        icon: MonitorSmartphone,
        color: "orange",
        title: "Online Class Support",
        desc: "Students get voice-based help with login issues and technical problems.",
      },
      {
        icon: Award,
        color: "cyan",
        title: "Result Announcements",
        desc: "AI delivers personalised result notifications to students and parents.",
      },
      {
        icon: Library,
        color: "red",
        title: "Library & Resources",
        desc: "Reserve resources and get due-date reminders through voice AI.",
      },
    ],
  },

  {
    id: "travel",
    label: "Travel",
    emoji: "✈️",
    gradient: "from-cyan-500 to-indigo-600",
    glow: "rgba(6,182,212,0.35)",
    accent: "#06b6d4",
    badge: "Travel & Tourism",
    headline: "Every journey,",
    sub: "assisted by intelligent voice.",
    description:
      "AI handles bookings, itineraries, and real-time travel support.",
    services: [
      {
        icon: Plane,
        color: "cyan",
        title: "Flight Bookings",
        desc: "Book, modify, or cancel flights through natural voice conversation.",
      },
      {
        icon: MapPin,
        color: "orange",
        title: "Hotel Reservations",
        desc: "Find and book accommodations by voice with personalised recommendations.",
      },
      {
        icon: Globe,
        color: "blue",
        title: "Itinerary Planning",
        desc: "AI builds a complete travel itinerary from a simple conversation.",
      },
      {
        icon: Camera,
        color: "green",
        title: "Tour & Activity Booking",
        desc: "Book guided tours and experiences with instant confirmations.",
      },
      {
        icon: Compass,
        color: "purple",
        title: "Travel Assistance",
        desc: "Real-time voice support during travel disruptions and delays.",
      },
      {
        icon: Shield,
        color: "red",
        title: "Travel Insurance",
        desc: "Purchase or claim travel insurance fully through voice AI.",
      },
    ],
  },
];

/* ───────────────────────── Color Maps ───────────────────────── */
const colorMap = {
  orange: {
    bg: "rgba(251,146,60,0.12)",
    icon: "#fb923c",
    border: "rgba(251,146,60,0.2)",
  },
  blue: {
    bg: "rgba(96,165,250,0.12)",
    icon: "#60a5fa",
    border: "rgba(96,165,250,0.2)",
  },
  purple: {
    bg: "rgba(167,139,250,0.12)",
    icon: "#a78bfa",
    border: "rgba(167,139,250,0.2)",
  },
  red: {
    bg: "rgba(248,113,113,0.12)",
    icon: "#f87171",
    border: "rgba(248,113,113,0.2)",
  },
  green: {
    bg: "rgba(52,211,153,0.12)",
    icon: "#34d399",
    border: "rgba(52,211,153,0.2)",
  },
  cyan: {
    bg: "rgba(34,211,238,0.12)",
    icon: "#22d3ee",
    border: "rgba(34,211,238,0.2)",
  },
};

/* ───────────────────────── Animated Card ───────────────────────── */
function ServiceCard({ icon: Icon, color, title, desc, index, visible }) {
  const c = colorMap[color];

  return (
    <div
      style={{
        background: "rgba(19,20,26,0.8)",
        border: `1px solid rgba(255,255,255,0.06)`,
        borderRadius: "1.25rem",
        padding: "1.75rem",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(24px) scale(0.97)",
        transition: `opacity 0.45s ease ${index * 80
          }ms, transform 0.45s ease ${index * 80}ms`,
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.border = `1px solid ${c.border}`;
        e.currentTarget.style.transform = "translateY(-3px) scale(1.01)";
        e.currentTarget.style.boxShadow = `0 12px 40px ${c.bg}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.border =
          "1px solid rgba(255,255,255,0.06)";
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 120,
          height: 120,
          background: `radial-gradient(circle at top right, ${c.bg}, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: "0.75rem",
          background: c.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.25rem",
        }}
      >
        <Icon size={22} color={c.icon} />
      </div>

      <h3
        style={{
          color: "#fff",
          fontWeight: 700,
          fontSize: "1.05rem",
          marginBottom: "0.6rem",
          fontFamily: "'Rajdhani', sans-serif",
          letterSpacing: "0.02em",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "#9ca3af",
          fontSize: "0.875rem",
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {desc}
      </p>
    </div>
  );
}



/* ───────────────────────── Main Component ───────────────────────── */
export default function Services({ navigate, pageMode }) {
  const [activeId, setActiveId] = useState("hotel");
  const [cardsVisible, setCardsVisible] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);

  const industry = INDUSTRIES.find((i) => i.id === activeId);

  function switchIndustry(id) {
    if (id === activeId) return;

    setCardsVisible(false);
    setHeaderVisible(false);

    setTimeout(() => {
      setActiveId(id);
      setHeaderVisible(true);

      setTimeout(() => {
        setCardsVisible(true);
      }, 100);
    }, 280);
  }

  const [isDark, setIsDark] = useState(
  document.documentElement.classList.contains("dark")
);

useEffect(() => {
  const observer = new MutationObserver(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}, []);

  return (
    <section
      id="services"
      style={{
        padding: "5rem 1.5rem 6rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        {/* ───────────────── HEADER ───────────────── */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "2.5rem",
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible
              ? "translateY(0)"
              : "translateY(16px)",
            transition: "opacity 0.35s ease, transform 0.35s ease",
          }}
        >
          <h2
  style={{
    fontSize: "clamp(2rem, 5vw, 4.2rem)",
    fontWeight: 900,
    lineHeight: 1.05,
    maxWidth: "900px",
    margin: "0 auto 0.75rem",
    fontFamily: "'Rajdhani', sans-serif",
    letterSpacing: "0.01em",
  }}
>
  {/* First Line */}
  <span
    style={{
      color: isDark ? "#f9fafb" : "#111827",
      opacity: 0.92,
    }}
  >
    {industry.headline}
  </span>

  <br />

  {/* Gradient Line */}
  <span
    style={{
      backgroundImage: `linear-gradient(90deg, ${industry.accent}, ${industry.accent}99)`,
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      color: "transparent",
      WebkitTextFillColor: "transparent",
      display: "inline-block",
      paddingBottom: "0.08em",
    }}
  >
    {industry.sub}
  </span>
</h2>

          <p
            style={{
              maxWidth: 560,
              margin: "1rem auto 0",
              color: "#9ca3af",
              fontSize: "0.975rem",
              lineHeight: 1.7,
            }}
          >
            {industry.description}
          </p>
        </div>

        {/* ───────────────── TABS ───────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "1.5rem",
            flexWrap: "wrap",
            gap: "0.75rem",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              justifyContent: "center",
              background: "rgba(255,255,255,0.03)",
              borderRadius: "9999px",
              padding: "0.35rem",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {INDUSTRIES.map((ind) => {
              const isActive = ind.id === activeId;

              return (
                <button
                  key={ind.id}
                  onClick={() => switchIndustry(ind.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    padding: "0.5rem 1.1rem",
                    borderRadius: "9999px",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'Rajdhani', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    letterSpacing: "0.04em",
                    transition: "all 0.25s ease",
                    background: isActive
                      ? `linear-gradient(135deg, ${ind.accent}22, ${ind.accent}44)`
                      : "transparent",
                    color: isActive ? ind.accent : "#6b7280",
                    boxShadow: isActive
                      ? `0 0 18px ${ind.glow}`
                      : "none",
                    outline: isActive
                      ? `1px solid ${ind.accent}55`
                      : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = "#d1d5db";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = "#6b7280";
                    }
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>
                    {ind.emoji}
                  </span>

                  {ind.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ───────────────── BADGE ───────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "3rem",
            marginTop: "-0.5rem",
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible
              ? "translateY(0)"
              : "translateY(10px)",
            transition: "all 0.35s ease",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.72rem",
              fontWeight: 800,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: industry.accent,
              background: `${industry.accent}15`,
              border: `1px solid ${industry.accent}30`,
              borderRadius: "9999px",
              padding: "0.45rem 1rem",
              fontFamily: "'Rajdhani', sans-serif",
              boxShadow: `0 0 18px ${industry.glow}`,
              backdropFilter: "blur(10px)",
            }}
          >
            <span style={{ fontSize: "1rem" }}>
              {industry.emoji}
            </span>

            {industry.badge}
          </span>
        </div>

        {/* ───────────────── CARDS ───────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {industry.services.map((svc, i) => (
            <ServiceCard
              key={`${activeId}-${svc.title}`}
              {...svc}
              index={i}
              visible={cardsVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}