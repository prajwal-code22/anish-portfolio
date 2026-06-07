import { useRef, useEffect, useState } from "react";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  useGetProfile,
  useListSkills,
  useListProjects,
  useListExperiences,
  useListEducation,
  useListServices,
  useListTestimonials,
  useListBlogPosts,
  useGetPortfolioStats,
  useSubmitContact,
} from "@workspace/api-client-react";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code2,
  Zap,
  Gauge,
  Lightbulb,
  Palette,
  Star,
  ChevronLeft,
  ChevronRight,
  Send,
  Download,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// --- Hooks ---
function useCounter(target: number, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return count;
}

// --- Reusable Section ---
function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <span className="font-mono text-xs tracking-widest text-primary uppercase mb-4 block">
        {label}
      </span>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-lg">{subtitle}</p>}
      <div className="mt-6 mx-auto w-16 h-0.5 bg-primary rounded-full" />
    </motion.div>
  );
}

// --- Typing Animation ---
function TypingText({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index % texts.length] || "";
    const speed = isDeleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (!isDeleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1));
      } else if (!isDeleting && displayed.length === current.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setIsDeleting(false);
        setIndex((i) => i + 1);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [displayed, isDeleting, index, texts]);

  return (
    <span className="text-primary">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

// ============== HERO ==============
function HeroSection() {
  const { data: profile } = useGetProfile();
  const titles = profile?.professionalTitle
    ? [profile.professionalTitle, profile.designation, "Open Source Contributor", "Problem Solver"]
    : ["Full Stack Developer", "Open Source Contributor", "Problem Solver"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-pulse [animation-delay:1s]" />

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary font-mono text-xs mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for work
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">
              {profile?.fullName?.split(" ")[0] || "Alex"}
            </span>
          </h1>
          <div className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-6 h-10">
            <TypingText texts={titles} />
          </div>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10 leading-relaxed">
            {profile?.shortBio || "Building elegant, high-performance web applications that solve real problems."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="rounded-full px-8 gap-2 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/30"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 gap-2 border-border/60 backdrop-blur-sm"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail className="h-4 w-4" /> Contact Me
            </Button>
            {profile?.resumeUrl && (
              <Button size="lg" variant="ghost" className="rounded-full px-8 gap-2" asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" /> Resume
                </a>
              </Button>
            )}
          </div>
          <div className="flex items-center justify-center gap-6 mt-10">
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:scale-110 transform">
                <FaGithub className="h-6 w-6" />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:scale-110 transform">
                <FaLinkedin className="h-6 w-6" />
              </a>
            )}
            {profile?.twitterUrl && (
              <a href={profile.twitterUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:scale-110 transform">
                <FaTwitter className="h-6 w-6" />
              </a>
            )}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ArrowDown className="h-4 w-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ============== STATS ==============
function StatItem({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useCounter(value, inView);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-black text-foreground">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-1 font-mono">{label}</div>
    </div>
  );
}

function StatsSection() {
  const { data: stats } = useGetPortfolioStats();
  if (!stats) return null;
  return (
    <section className="border-y border-border/50 bg-card/30 backdrop-blur-sm py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem value={stats.totalProjects} suffix="+" label="Projects Shipped" />
          <StatItem value={stats.yearsOfExperience} suffix="+" label="Years Experience" />
          <StatItem value={stats.totalSkills} suffix="+" label="Technologies" />
          <StatItem value={stats.totalTestimonials} suffix="" label="Happy Clients" />
        </div>
      </div>
    </section>
  );
}

// ============== ABOUT ==============
function AboutSection() {
  const { data: profile } = useGetProfile();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 container mx-auto px-4 md:px-6">
      <SectionHeading label="// about_me" title="Who I Am" />
      <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Avatar + decoration */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative mx-auto w-72 h-72 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-violet-500/30 rotate-6 blur-sm" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-primary/20 bg-card">
              {profile?.profileImageUrl ? (
                <img src={profile.profileImageUrl} alt={profile.fullName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-violet-500/20">
                  <span className="font-mono text-6xl font-black text-primary/60">
                    {profile?.fullName?.split(" ").map(n => n[0]).join("") || "AM"}
                  </span>
                </div>
              )}
            </div>
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-card border border-border shadow-lg font-mono text-xs text-primary">
              &lt;available_for_hire /&gt;
            </div>
          </div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6"
        >
          <div>
            <h3 className="text-2xl font-bold mb-4">
              {profile?.fullName || "Alex Morgan"}
              <span className="block text-primary text-lg font-medium mt-1">{profile?.designation}</span>
            </h3>
            {profile ? (
              <p className="text-muted-foreground leading-relaxed">{profile.aboutContent || profile.shortBio}</p>
            ) : (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
            )}
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-1 gap-3">
            {profile?.email && (
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{profile.email}</span>
              </div>
            )}
            {profile?.phone && (
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{profile.phone}</span>
              </div>
            )}
            {profile?.address && (
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">{profile.address}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 flex-wrap">
            {profile?.githubUrl && (
              <Button variant="outline" size="sm" className="rounded-full gap-2" asChild>
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  <FaGithub className="h-4 w-4" /> GitHub
                </a>
              </Button>
            )}
            {profile?.linkedinUrl && (
              <Button variant="outline" size="sm" className="rounded-full gap-2" asChild>
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  <FaLinkedin className="h-4 w-4" /> LinkedIn
                </a>
              </Button>
            )}
            {profile?.resumeUrl && (
              <Button size="sm" className="rounded-full gap-2 bg-primary hover:bg-primary/90" asChild>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" /> Download CV
                </a>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============== SKILLS ==============
function SkillBar({ name, percentage, delay }: { name: string; percentage: number; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="font-mono text-primary text-xs">{percentage}%</span>
      </div>
      <div className="h-1.5 bg-border/60 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-violet-400 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${percentage}%` } : {}}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function SkillsSection() {
  const { data: skills, isLoading } = useListSkills();

  const grouped = skills?.reduce(
    (acc, skill) => {
      const cat = skill.category || "General";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  ) || {};

  return (
    <section id="skills" className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading label="// my_stack" title="Skills & Expertise" subtitle="Technologies I work with every day" />
        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-6 w-24" />
                {[1, 2, 3, 4].map(j => <Skeleton key={j} className="h-8 w-full" />)}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {Object.entries(grouped).map(([category, categorySkills]) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-5 p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <h3 className="font-mono text-xs tracking-widest text-primary uppercase flex items-center gap-2">
                  <Code2 className="h-3.5 w-3.5" /> {category}
                </h3>
                {(categorySkills || []).map((skill, i) => (
                  <SkillBar key={skill.id} name={skill.name} percentage={skill.percentage} delay={i * 0.1} />
                ))}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ============== EXPERIENCE ==============
function ExperienceSection() {
  const { data: experiences, isLoading } = useListExperiences();

  return (
    <section id="experience" className="py-24 container mx-auto px-4 md:px-6">
      <SectionHeading label="// career" title="Work Experience" />
      {isLoading ? (
        <div className="space-y-8 max-w-2xl mx-auto">
          {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
        </div>
      ) : (
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
          <div className="space-y-8">
            {(experiences || []).map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-20"
              >
                <div className="absolute left-5 top-6 w-6 h-6 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{exp.position}</h3>
                      <p className="text-primary font-medium text-sm">{exp.companyName}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs text-muted-foreground">{exp.startDate}</span>
                      <span className="font-mono text-xs text-muted-foreground"> — </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {exp.isCurrent ? "Present" : (exp.endDate || "")}
                      </span>
                      {exp.isCurrent && (
                        <div className="flex justify-end mt-1">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Current
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

// ============== EDUCATION ==============
function EducationSection() {
  const { data: education, isLoading } = useListEducation();

  return (
    <section id="education" className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading label="// academic" title="Education" />
        {isLoading ? (
          <div className="space-y-6 max-w-2xl mx-auto">
            {[1, 2].map(i => <Skeleton key={i} className="h-28 w-full rounded-2xl" />)}
          </div>
        ) : (
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
            <div className="space-y-8">
              {(education || []).map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-20"
                >
                  <div className="absolute left-5 top-6 w-6 h-6 rounded-full border-2 border-violet-400 bg-background flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-violet-400" />
                  </div>
                  <div className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{edu.institution}</h3>
                        <p className="text-primary font-medium text-sm">{edu.degree}</p>
                        {edu.faculty && <p className="text-muted-foreground text-xs">{edu.faculty}</p>}
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.startYear} — {edu.endYear || "Present"}
                      </span>
                    </div>
                    {edu.description && (
                      <p className="text-muted-foreground text-sm leading-relaxed">{edu.description}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ============== SERVICES ==============
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2, Zap, Gauge, Lightbulb, Palette, Github,
};

function ServicesSection() {
  const { data: services, isLoading } = useListServices();

  return (
    <section id="services" className="py-24 container mx-auto px-4 md:px-6">
      <SectionHeading label="// what_i_do" title="Services" subtitle="How I can help your business grow" />
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => <Skeleton key={i} className="h-40 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(services || []).map((service, i) => {
            const Icon = (service.icon && iconMap[service.icon]) ? iconMap[service.icon] : Code2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// ============== PROJECTS ==============
function ProjectsSection() {
  const { data: projects, isLoading } = useListProjects({ params: { featured: true } });
  const [, setLocation] = useLocation();

  return (
    <section id="projects" className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading label="// featured_work" title="Projects" subtitle="Things I've built that I'm proud of" />
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-72 rounded-2xl" />)}
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(projects || []).map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  onClick={() => setLocation(`/projects/${project.slug}`)}
                  className="group cursor-pointer rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
                >
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-violet-500/10 relative overflow-hidden">
                    {project.thumbnailUrl ? (
                      <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-mono text-4xl font-black text-primary/20 group-hover:text-primary/30 transition-colors">
                          {project.title.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4 gap-2">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                          className="p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors">
                          <FaGithub className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                          className="p-2 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{project.shortDescription}</p>
                    <div className="flex flex-wrap gap-2">
                      {(project.technologies || []).slice(0, 4).map(tech => (
                        <Badge key={tech} variant="secondary" className="font-mono text-xs rounded-full">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 gap-2 border-border/60"
                onClick={() => setLocation("/projects")}
              >
                View All Projects <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

// ============== TESTIMONIALS ==============
function TestimonialsSection() {
  const { data: testimonials, isLoading } = useListTestimonials();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!testimonials?.length) return;
    const timer = setInterval(() => {
      setActiveIndex(i => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials]);

  if (isLoading) {
    return (
      <section className="py-24 container mx-auto px-4 md:px-6">
        <SectionHeading label="// clients" title="Testimonials" />
        <Skeleton className="h-48 w-full max-w-2xl mx-auto rounded-2xl" />
      </section>
    );
  }

  if (!testimonials?.length) return null;

  const active = testimonials[activeIndex];

  return (
    <section className="py-24 container mx-auto px-4 md:px-6">
      <SectionHeading label="// clients" title="What People Say" />
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="p-8 md:p-10 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm relative"
          >
            <div className="absolute top-6 right-8 text-primary/20 font-serif text-6xl leading-none select-none">"</div>
            <div className="flex gap-1 mb-6">
              {Array.from({ length: active.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-lg leading-relaxed text-foreground mb-8">{active.review}</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-violet-400/30 flex items-center justify-center border border-primary/20">
                {active.imageUrl ? (
                  <img src={active.imageUrl} alt={active.clientName} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="font-bold text-primary">{active.clientName[0]}</span>
                )}
              </div>
              <div>
                <p className="font-bold">{active.clientName}</p>
                <p className="text-sm text-muted-foreground">{active.position}, {active.company}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-center gap-4 mt-8">
          <button onClick={() => setActiveIndex(i => (i - 1 + testimonials.length) % testimonials.length)}
            className="p-2 rounded-full border border-border/50 hover:border-primary/50 hover:text-primary transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveIndex(i)}
                className={cn("w-2 h-2 rounded-full transition-all", i === activeIndex ? "bg-primary w-6" : "bg-border")} />
            ))}
          </div>
          <button onClick={() => setActiveIndex(i => (i + 1) % testimonials.length)}
            className="p-2 rounded-full border border-border/50 hover:border-primary/50 hover:text-primary transition-colors">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ============== BLOG ==============
function BlogPreviewSection() {
  const { data: posts, isLoading } = useListBlogPosts();
  const [, setLocation] = useLocation();
  const preview = posts?.slice(0, 3) || [];

  return (
    <section id="blog" className="py-24 bg-card/20">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading label="// thoughts" title="From the Blog" subtitle="Writing about code, systems, and the craft of engineering" />
        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-48 rounded-2xl" />)}
          </div>
        ) : preview.length === 0 ? (
          <p className="text-center text-muted-foreground">No posts yet. Check back soon.</p>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-8">
              {preview.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  onClick={() => setLocation(`/blog/${post.slug}`)}
                  className="group cursor-pointer rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
                >
                  {post.featuredImageUrl && (
                    <div className="aspect-video overflow-hidden">
                      <img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-mono text-xs text-muted-foreground mb-3">
                      {new Date(post.publishedDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </p>
                    <h3 className="font-bold text-base mb-2 group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{post.shortDescription}</p>
                  </div>
                </motion.article>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="rounded-full px-8 gap-2" onClick={() => setLocation("/blog")}>
                Read All Posts <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

// ============== CONTACT ==============
function ContactSection() {
  const { data: profile } = useGetProfile();
  const submitContact = useSubmitContact();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContact.mutateAsync({ data: form });
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 container mx-auto px-4 md:px-6">
      <SectionHeading label="// get_in_touch" title="Contact Me" subtitle="Have a project in mind? Let's talk." />
      <div className="grid md:grid-cols-2 gap-16 max-w-4xl mx-auto">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div>
            <h3 className="font-bold text-xl mb-4">Let's build something together</h3>
            <p className="text-muted-foreground leading-relaxed">
              Whether you have a project in mind, a question about my work, or just want to connect —
              my inbox is always open. I'll do my best to get back to you within 24 hours.
            </p>
          </div>
          <div className="space-y-4">
            {profile?.email && (
              <a href={`mailto:${profile.email}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground">Email</p>
                  <p className="font-medium text-sm">{profile.email}</p>
                </div>
              </a>
            )}
            {profile?.phone && (
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground">Phone</p>
                  <p className="font-medium text-sm">{profile.phone}</p>
                </div>
              </div>
            )}
            {profile?.address && (
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground">Location</p>
                  <p className="font-medium text-sm">{profile.address}</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4 p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-mono text-xs text-muted-foreground">Name</label>
              <Input
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
                className="rounded-xl bg-background/50"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-mono text-xs text-muted-foreground">Email</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                className="rounded-xl bg-background/50"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-xs text-muted-foreground">Subject</label>
            <Input
              placeholder="What's this about?"
              value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              required
              className="rounded-xl bg-background/50"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-xs text-muted-foreground">Message</label>
            <Textarea
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              required
              rows={5}
              className="rounded-xl bg-background/50 resize-none"
            />
          </div>
          <Button
            type="submit"
            className="w-full rounded-xl gap-2 bg-primary hover:bg-primary/90 text-white"
            disabled={submitContact.isPending}
          >
            {submitContact.isPending ? (
              <>Sending...</>
            ) : (
              <><Send className="h-4 w-4" /> Send Message</>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

// ============== BACK TO TOP ==============
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors"
        >
          <ArrowDown className="h-4 w-4 rotate-180" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ============== HOME PAGE ==============
export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <ContactSection />
      <BackToTop />
    </>
  );
}
