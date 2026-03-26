import {
  ChevronDown,
  ChevronUp,
  Globe,
  Mail,
  Menu,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ---- Data ----

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Org Chart", href: "#orgchart" },
  { label: "Contact Us", href: "#contact" },
];

const commitmentCards = [
  {
    icon: Star,
    title: "Customer Focus",
    desc: "Dedicated to delivering exceptional customer experiences and ensuring satisfaction at every touchpoint.",
  },
  {
    icon: Users,
    title: "Process Excellence",
    desc: "Driving continuous improvement through automation, Lean programs, and best-in-class account management.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    desc: "Serving customers across North America, UK&I, and Latin America from our GCC centers in Bangalore and Bogota.",
  },
];

const leaders = [
  {
    initials: "VS",
    name: "Vishal Suvarna",
    title: "Associate Director",
    dept: "Accounts Management",
    location: "GCC-Bangalore",
    bio: "Started with Iron Mountain in 2012, currently serving as Associate Director Customer Success CoE. Previously managed NCSP, QA, Federal Account Setup for North America, and Account Closures for NA/UKI. Overseeing a team of 45 members across GCC Bangalore and Bogota. MDP Certified. Previously worked with Infosys for 6.5 years.",
  },
  {
    initials: "SS",
    name: "Santhosh Salian",
    title: "Supervisor",
    dept: "Accounts Management",
    location: "GCC-Bangalore",
    bio: "Over 10 years of experience in financial analysis and contract management. Involved in process automation and Lean program at Iron Mountain. Always ready to take on new challenges and dedicate to resolving customer queries, ensuring best possible experience and satisfaction.",
  },
  {
    initials: "KK",
    name: "Karunakara Kanthappa",
    title: "Supervisor",
    dept: "Accounts Management",
    location: "GCC-Bangalore",
    bio: "Over 11 years of experience in customer-facing roles. Previously managed the UK&I Customer Care team responsible for indexing, order management, inventory management, profile changes, and IMConnect Livechat.",
  },
  {
    initials: "DB",
    name: "Daniel Bohorquez",
    title: "Supervisor",
    dept: "Accounts Management",
    location: "GBS-Bogota",
    bio: "Around 4 years of experience leading teams in the BPO industry and 10 months at Iron Mountain. Passionate about excellent customer experience and empathy.",
  },
];

const teamGroups = [
  {
    supervisor: "Santhosh Salian",
    members: [
      { name: "MD Anas", role: "Customer Success Specialist" },
      { name: "Parbesh Thapiyal", role: "Customer Success Specialist" },
      { name: "Syed Salman", role: "Customer Success Specialist" },
      { name: "Junaid Farooq Mir", role: "Customer Success Specialist" },
      { name: "Lakshmi Selveraj", role: "Customer Success Specialist" },
      { name: "Seema J", role: "Customer Success Specialist" },
      { name: "Manoj Kumar A R", role: "Customer Success Specialist" },
      { name: "Bishal Chettri", role: "Customer Success Specialist" },
      { name: "Syed Sumair", role: "Customer Success Analyst" },
      { name: "Riza Saba", role: "Customer Success Analyst" },
      { name: "Deepika Dinesh", role: "Customer Success Analyst" },
    ],
  },
  {
    supervisor: "Karunakara Kanthappa",
    members: [
      { name: "Anand S", role: "Customer Success Specialist" },
      { name: "Neelmoni Baruah", role: "Customer Success Specialist" },
      { name: "Naresh Nanajah", role: "Customer Success Specialist" },
      { name: "Nithya K", role: "Customer Success Specialist" },
      { name: "Mallikarjun KG", role: "Customer Success Specialist" },
      { name: "Shrija VK", role: "Customer Success Specialist" },
      { name: "Fabin A", role: "Customer Success Specialist" },
      {
        name: "Shaikh Arsalan Liyaqatali",
        role: "Customer Success Specialist",
      },
      { name: "Shreya Gupta", role: "Customer Success Specialist" },
      { name: "Juhi Das", role: "Customer Success Specialist" },
      { name: "Suraj Shenoy M", role: "Customer Success Specialist" },
      { name: "Ramesh Kannan M", role: "Customer Success Specialist" },
      { name: "Susheen Kumar Rai", role: "Customer Success Analyst" },
      { name: "Nagarathinam B", role: "Customer Success Analyst" },
      { name: "Mahesh Prabhu", role: "Customer Success Specialist" },
    ],
  },
  {
    supervisor: "Daniel Bohorquez",
    members: [
      {
        name: "Maria Fernanda Vasquez Suarez",
        role: "Customer Success Specialist",
      },
      { name: "Andrey Alvarado", role: "Customer Success Specialist" },
      { name: "Diego Bello", role: "Customer Success Specialist" },
      {
        name: "Daniela Alejandra Galeano",
        role: "Customer Success Specialist",
      },
      { name: "Jorleny Andrea Caicedo", role: "Customer Success Specialist" },
      { name: "Nicol Cordoba", role: "Customer Success Specialist" },
      { name: "Bryan Hueso Castro", role: "Customer Success Specialist" },
      {
        name: "Valentina Taborda Martinez",
        role: "Customer Success Specialist",
      },
      { name: "Luis Alejandro Velasquez", role: "Associate Professional" },
      { name: "Daniela Montaña", role: "Customer Success Specialist" },
    ],
  },
];

const contactCards = [
  { label: "BFSI", email: "ambfsi@ironmountain.com", color: "bg-[#0B2D4B]" },
  { label: "HLS", email: "amhlssge@ironmountain.com", color: "bg-[#6B0F1A]" },
  {
    label: "Enterprise",
    email: "amenterprises@ironmountain.com",
    color: "bg-[#0A3558]",
  },
  {
    label: "Reporting",
    email: "amreporting@ironmountain.com",
    color: "bg-[#7A1520]",
  },
];

// ---- Helper ----
function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

const avatarColors = [
  "bg-[#0B2D4B]",
  "bg-[#6B0F1A]",
  "bg-[#0A3558]",
  "bg-[#7A1520]",
  "bg-[#1a4a6b]",
  "bg-[#4a0d16]",
];

function avatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + hash * 31;
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

// ---- Components ----

function Avatar({
  name,
  size = "md",
}: { name: string; size?: "sm" | "md" | "lg" }) {
  const sizeClass =
    size === "sm"
      ? "w-10 h-10 text-sm"
      : size === "lg"
        ? "w-20 h-20 text-2xl"
        : "w-14 h-14 text-lg";
  return (
    <div
      className={`${sizeClass} ${avatarColor(name)} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}
    >
      {getInitials(name)}
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <div
              className="w-8 h-8 rounded flex items-center justify-center"
              style={{ background: "#0B2D4B" }}
            >
              <span className="text-white font-black text-sm">IM</span>
            </div>
            <div>
              <div
                className="text-xs font-semibold"
                style={{ color: "#0B2D4B" }}
              >
                IRON MOUNTAIN
              </div>
              <div className="text-xs text-gray-500 leading-none">
                Center of Excellence
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm font-medium text-gray-700 hover:text-[#0B2D4B] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-ocid="nav.primary_button"
              className="px-4 py-2 rounded text-white text-sm font-semibold transition-colors bg-[#6B0F1A] hover:bg-[#7A1520]"
            >
              Client Portal
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="flex flex-col px-4 py-3 gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-sm font-medium text-gray-700 hover:text-[#0B2D4B] py-1"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                data-ocid="nav.primary_button"
                className="px-4 py-2 rounded text-white text-sm font-semibold text-center bg-[#6B0F1A]"
                onClick={() => {
                  setMobileOpen(false);
                  window.location.hash = "#contact";
                }}
              >
                Client Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('/assets/generated/hero-office.dim_1920x800.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(11,45,75,0.92) 0%, rgba(10,53,88,0.88) 50%, rgba(107,15,26,0.7) 100%)",
        }}
      />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm uppercase tracking-[0.3em] text-blue-200 font-semibold mb-4"
        >
          Iron Mountain Center of Excellence
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase text-white leading-tight mb-6 tracking-tight"
        >
          Customer Success
          <br />
          Team
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Elevating Partnerships, Driving Growth, &amp; Delivering Exceptional
          Value.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#team"
            data-ocid="hero.primary_button"
            className="px-8 py-3 rounded font-semibold text-white text-base transition-all hover:scale-105"
            style={{ background: "#6B0F1A" }}
          >
            Meet the Team
          </a>
          <a
            href="#about"
            data-ocid="hero.secondary_button"
            className="px-8 py-3 rounded font-semibold text-white text-base border border-white/40 hover:bg-white/10 transition-all"
          >
            Our Commitment
          </a>
        </motion.div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}

function CommitmentSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#6B0F1A" }}
          >
            Our Mission
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B2D4B" }}
          >
            Our Commitment to Excellence
          </h2>
          <div
            className="w-16 h-1 mx-auto mt-4 rounded"
            style={{ background: "#6B0F1A" }}
          />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {commitmentCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`commitment.card.${i + 1}`}
              className="bg-white rounded-xl shadow-card border border-gray-100 p-8 hover:shadow-lg transition-shadow"
            >
              <div
                className="w-14 h-14 rounded-lg flex items-center justify-center mb-5"
                style={{ background: "rgba(107,15,26,0.08)" }}
              >
                <card.icon size={26} style={{ color: "#6B0F1A" }} />
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ color: "#0B2D4B" }}
              >
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeaderCard({
  leader,
  index,
}: {
  leader: (typeof leaders)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      data-ocid={`leaders.card.${index + 1}`}
      className="bg-white rounded-xl shadow-card border border-gray-100 p-6 flex flex-col"
    >
      <div className="flex items-start gap-4 mb-4">
        <Avatar name={leader.name} size="lg" />
        <div>
          <h3 className="text-lg font-bold" style={{ color: "#0B2D4B" }}>
            {leader.name}
          </h3>
          <p className="text-sm font-semibold" style={{ color: "#6B0F1A" }}>
            {leader.title}
          </p>
          <p className="text-xs text-gray-500">{leader.dept}</p>
          <span
            className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium text-white"
            style={{ background: "#0B2D4B" }}
          >
            {leader.location}
          </span>
        </div>
      </div>
      <p
        className={`text-sm text-gray-600 leading-relaxed flex-1 ${expanded ? "" : "line-clamp-3"}`}
      >
        {leader.bio}
      </p>
      <button
        type="button"
        className="mt-3 text-xs font-semibold flex items-center gap-1 hover:underline"
        style={{ color: "#6B0F1A" }}
        onClick={() => setExpanded(!expanded)}
        data-ocid={`leaders.card.${index + 1}.toggle`}
      >
        {expanded ? (
          <>
            <ChevronUp size={14} /> Show Less
          </>
        ) : (
          <>
            <ChevronDown size={14} /> Read More
          </>
        )}
      </button>
    </motion.div>
  );
}

function LeadersSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#6B0F1A" }}
          >
            Leadership
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B2D4B" }}
          >
            Meet Our Customer Success Leaders
          </h2>
          <div
            className="w-16 h-1 mx-auto mt-4 rounded"
            style={{ background: "#6B0F1A" }}
          />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {leaders.map((l, i) => (
            <LeaderCard key={l.name} leader={l} index={i} />
          ))}
        </div>
        {/* Varun Dwarki */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-ocid="leaders.varun_card"
          className="flex items-center gap-4 p-5 rounded-xl border border-gray-200 bg-gray-50 max-w-sm"
        >
          <Avatar name="Varun Dwarki" size="md" />
          <div>
            <h4 className="font-bold" style={{ color: "#0B2D4B" }}>
              Varun Dwarki
            </h4>
            <p className="text-sm" style={{ color: "#6B0F1A" }}>
              Business Analyst
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function OrgChartSection() {
  const orgData = [
    {
      name: "Santhosh Salian",
      title: "Supervisor",
      location: "Bangalore",
      count: 11,
    },
    {
      name: "Karunakara Kanthappa",
      title: "Supervisor",
      location: "Bangalore",
      count: 15,
    },
    {
      name: "Daniel Bohorquez",
      title: "Supervisor",
      location: "Bogota",
      count: 10,
    },
    {
      name: "Varun Dwarki",
      title: "Business Analyst",
      location: "Bangalore",
      count: 0,
    },
  ];

  return (
    <section id="orgchart" className="py-20" style={{ background: "#EEF1F4" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#6B0F1A" }}
          >
            Structure
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B2D4B" }}
          >
            COE Customer Success Org Chart
          </h2>
          <div
            className="w-16 h-1 mx-auto mt-4 rounded"
            style={{ background: "#6B0F1A" }}
          />
        </motion.div>

        <div className="flex flex-col items-center gap-0">
          {/* Top Node */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            data-ocid="orgchart.top_card"
            className="flex flex-col items-center"
          >
            <div
              className="rounded-xl px-8 py-5 text-white shadow-lg text-center min-w-[220px]"
              style={{ background: "#0B2D4B" }}
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 text-white font-bold text-lg">
                VS
              </div>
              <p className="font-bold text-base">Vishal Suvarna</p>
              <p className="text-sm text-blue-200">Associate Director</p>
              <p className="text-xs text-blue-300 mt-1">Accounts Management</p>
              <span className="inline-block mt-2 px-2 py-0.5 rounded text-xs bg-white/10 text-blue-100">
                GCC-Bangalore
              </span>
            </div>
            {/* vertical line down */}
            <div className="w-0.5 h-8" style={{ background: "#0B2D4B" }} />
          </motion.div>

          {/* Horizontal connector */}
          <div className="relative flex items-start justify-center w-full max-w-5xl">
            {/* Horizontal line */}
            <div
              className="absolute top-0 left-[12.5%] right-[12.5%] h-0.5"
              style={{ background: "#0B2D4B" }}
            />
            {/* 4 vertical drops */}
            <div className="grid grid-cols-4 w-full gap-4">
              {orgData.map((node, i) => (
                <motion.div
                  key={node.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  data-ocid={`orgchart.node.${i + 1}`}
                  className="flex flex-col items-center"
                >
                  <div
                    className="w-0.5 h-8"
                    style={{ background: "#0B2D4B" }}
                  />
                  <div
                    className="rounded-xl p-4 text-center w-full shadow-card border-2"
                    style={{
                      background: "#fff",
                      borderColor:
                        node.title === "Business Analyst"
                          ? "#6B0F1A"
                          : "#0A3558",
                    }}
                  >
                    <Avatar name={node.name} size="sm" />
                    <p
                      className="font-bold text-sm mt-2"
                      style={{ color: "#0B2D4B" }}
                    >
                      {node.name}
                    </p>
                    <p
                      className="text-xs font-semibold mt-1"
                      style={{
                        color:
                          node.title === "Business Analyst"
                            ? "#6B0F1A"
                            : "#0A3558",
                      }}
                    >
                      {node.title}
                    </p>
                    <p className="text-xs text-gray-500">{node.location}</p>
                    {node.count > 0 && (
                      <div
                        className="mt-3 inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs text-white font-semibold"
                        style={{ background: "#6B0F1A" }}
                      >
                        <Users size={12} />
                        {node.count} members
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Total Team Members", value: "45+" },
            { label: "GCC Bangalore", value: "35" },
            { label: "GBS Bogota", value: "10" },
            { label: "Years of Excellence", value: "12+" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              data-ocid={`orgchart.stat.${i + 1}`}
              className="rounded-xl p-6 text-center text-white"
              style={{ background: i % 2 === 0 ? "#0B2D4B" : "#6B0F1A" }}
            >
              <p className="text-3xl font-black">{stat.value}</p>
              <p className="text-sm text-white/80 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TeamSection() {
  const [openGroup, setOpenGroup] = useState<number | null>(0);

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#6B0F1A" }}
          >
            Our People
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B2D4B" }}
          >
            Full Team Directory
          </h2>
          <div
            className="w-16 h-1 mx-auto mt-4 rounded"
            style={{ background: "#6B0F1A" }}
          />
        </motion.div>

        <div className="space-y-4" data-ocid="team.list">
          {teamGroups.map((group, gi) => (
            <motion.div
              key={group.supervisor}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              data-ocid={`team.item.${gi + 1}`}
              className="rounded-xl border border-gray-200 overflow-hidden shadow-xs"
            >
              <button
                type="button"
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                style={{ background: openGroup === gi ? "#0B2D4B" : "#fff" }}
                onClick={() => setOpenGroup(openGroup === gi ? null : gi)}
                data-ocid={`team.item.${gi + 1}.toggle`}
              >
                <div className="flex items-center gap-3">
                  <Avatar name={group.supervisor} size="sm" />
                  <div className="text-left">
                    <p
                      className="font-bold text-sm"
                      style={{ color: openGroup === gi ? "#fff" : "#0B2D4B" }}
                    >
                      Team under {group.supervisor}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        color: openGroup === gi ? "#bfdbfe" : "#6B0F1A",
                      }}
                    >
                      {group.members.length} members
                    </p>
                  </div>
                </div>
                {openGroup === gi ? (
                  <ChevronUp size={20} color={"#fff"} />
                ) : (
                  <ChevronDown size={20} color={"#6B0F1A"} />
                )}
              </button>

              <AnimatePresence initial={false}>
                {openGroup === gi && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 p-5">
                      {group.members.map((member, mi) => (
                        <div
                          key={member.name}
                          data-ocid={`team.item.${gi + 1}.member.${mi + 1}`}
                          className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-gray-300 transition-colors"
                        >
                          <Avatar name={member.name} size="sm" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-gray-800 truncate">
                              {member.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {member.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-20" style={{ background: "#EEF1F4" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-xs uppercase tracking-widest font-semibold mb-2"
            style={{ color: "#6B0F1A" }}
          >
            Connect
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: "#0B2D4B" }}
          >
            Get in Touch with Our COE Team
          </h2>
          <div
            className="w-16 h-1 mx-auto mt-4 rounded"
            style={{ background: "#6B0F1A" }}
          />
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Reach out to the right team for your needs. Our specialists are here
            to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((c, i) => (
            <motion.a
              key={c.label}
              href={`mailto:${c.email}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              data-ocid={`contact.card.${i + 1}`}
              className={`${c.color} rounded-xl p-8 text-white text-center shadow-card hover:opacity-90 transition-opacity block`}
            >
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-5">
                <Mail size={26} className="text-white" />
              </div>
              <p className="text-2xl font-black mb-2">{c.label}</p>
              <p className="text-sm text-white/80 break-all">{c.email}</p>
              <div className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-xs font-semibold">
                Send Email
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-12" style={{ background: "#0B2D4B" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded flex items-center justify-center bg-white/10">
                <span className="text-white font-black text-sm">IM</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm">
                  IRON MOUNTAIN
                </div>
                <div className="text-blue-300 text-xs">
                  Center of Excellence
                </div>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Customer Success Team — Elevating partnerships and delivering
              exceptional value across global operations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    className="text-blue-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Contact Info
            </h4>
            <ul className="space-y-2">
              {contactCards.map((c) => (
                <li key={c.email}>
                  <a
                    href={`mailto:${c.email}`}
                    data-ocid="footer.link"
                    className="text-blue-300 hover:text-white text-sm transition-colors flex items-center gap-2"
                  >
                    <Mail size={13} />
                    <span>
                      {c.label}: {c.email}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-300">
          <p>&copy; {year} Iron Mountain. All rights reserved.</p>
          <p>
            Built with <span className="text-red-400">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <CommitmentSection />
        <LeadersSection />
        <OrgChartSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
