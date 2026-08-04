import Link from "next/link";
import { Button } from "@/components/ui";
import {
  Brain,
  Users,
  Zap,
  Shield,
  ArrowRight,
  Star,
  CheckCircle,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Clock,
  Target,
  Lightbulb,
  Heart,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center">
              <Brain className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Helplytics <span className="gradient-text">AI</span>
            </span>
          </Link>
          <nav className="hidden sm:flex items-center gap-1">
            <a href="#features" className="px-3 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Features
            </a>
            <a href="#how-it-works" className="px-3 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
              How It Works
            </a>
            <a href="#testimonials" className="px-3 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800">
              Testimonials
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm" className="gap-1.5">
                Get Started <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden hero-gradient">
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 h-72 w-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 h-96 w-96 bg-purple-500/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="animate-float inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-8">
              <Sparkles className="h-4 w-4" />
              AI-Powered Community Platform
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1]">
              <span className="text-neutral-900 dark:text-white">
                Where Community
              </span>
              <br />
              <span className="gradient-text">Meets Intelligence</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-8 text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Connect with skilled helpers in your community. Our AI matches
              your needs with the right people — fast, trusted, and effortless.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up">
                <Button
                  size="lg"
                  className="animate-glow gap-2 text-base px-8 py-3.5 rounded-xl"
                >
                  Start Helping Today{" "}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button
                  variant="secondary"
                  size="lg"
                  className="text-base px-8 py-3.5 rounded-xl"
                >
                  See How It Works
                </Button>
              </a>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center justify-center gap-6 text-sm text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Free to join
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-green-500" />
                No credit card required
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-green-500" />
                AI-matched helpers
              </div>
            </div>
          </div>

          {/* Hero Visual / App Preview */}
          <div className="mt-16 sm:mt-20 max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden gradient-border">
              <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800 p-1">
                <div className="rounded-xl bg-card border border-border overflow-hidden shadow-2xl">
                  {/* Mock App Header */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                    <div className="flex gap-1.5">
                      <div className="h-3 w-3 rounded-full bg-red-400" />
                      <div className="h-3 w-3 rounded-full bg-amber-400" />
                      <div className="h-3 w-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="px-4 py-1 rounded-lg bg-muted text-xs text-neutral-500 dark:text-neutral-400">
                        helplytics.ai/dashboard
                      </div>
                    </div>
                  </div>
                  {/* Mock Content */}
                  <div className="p-6 sm:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        {
                          icon: <Target className="h-5 w-5 text-accent" />,
                          title: "New Request",
                          desc: "Web Development Help",
                          tag: "AI Matched",
                        },
                        {
                          icon: <Users className="h-5 w-5 text-purple-500" />,
                          title: "Helper Found",
                          desc: "Ahmad K. — React Expert",
                          tag: "Trust Score: 98%",
                        },
                        {
                          icon: <CheckCircle className="h-5 w-5 text-green-500" />,
                          title: "Request Solved",
                          desc: "Bug fixed in 2 hours",
                          tag: "5 Stars",
                        },
                      ].map((item, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-xl border border-border bg-muted/30"
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center">
                              {item.icon}
                            </div>
                            <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                              {item.title}
                            </div>
                          </div>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-2">
                            {item.desc}
                          </p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent/10 text-accent">
                            {item.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-neutral-400 dark:text-neutral-500 mb-8 uppercase tracking-wider">
            Trusted by communities across the globe
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {["SMIT", "Grand Coding Night", "AI Community", "Dev Connect", "Open Source Hub"].map(
              (name) => (
                <span
                  key={name}
                  className="text-lg font-bold text-neutral-300 dark:text-neutral-600 tracking-tight"
                >
                  {name}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "500+", label: "Active Helpers", icon: <Users className="h-5 w-5" /> },
              { value: "1,200+", label: "Requests Solved", icon: <CheckCircle className="h-5 w-5" /> },
              { value: "98%", label: "Satisfaction Rate", icon: <Heart className="h-5 w-5" /> },
              { value: "50+", label: "Skill Categories", icon: <Lightbulb className="h-5 w-5" /> },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 rounded-2xl glass gradient-border"
              >
                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent/10 text-accent mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="py-20 sm:py-28 bg-neutral-50 dark:bg-neutral-900/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Zap className="h-3.5 w-3.5" />
              Simple Process
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
              Three steps to get help or offer yours to the community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-accent via-purple-500 to-pink-500 opacity-20" />

            {[
              {
                step: "01",
                icon: <Users className="h-6 w-6" />,
                title: "Create Your Profile",
                description:
                  "Sign up as someone who needs help, a helper, or both. Showcase your skills and set your availability.",
                color: "from-accent to-blue-500",
              },
              {
                step: "02",
                icon: <Brain className="h-6 w-6" />,
                title: "AI Matches You",
                description:
                  "Our AI categorizes requests, suggests tags, and matches them with the perfect helper — instantly.",
                color: "from-purple-500 to-pink-500",
              },
              {
                step: "03",
                icon: <TrendingUp className="h-6 w-6" />,
                title: "Solve & Grow",
                description:
                  "Help others, earn trust scores, climb the leaderboard, and unlock achievement badges.",
                color: "from-pink-500 to-rose-500",
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="relative z-10 inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br text-white shadow-lg mb-6">
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color}`}
                  />
                  <div className="relative z-10">{item.icon}</div>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 text-6xl font-black text-neutral-100 dark:text-neutral-800 -z-0">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs mx-auto">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Powerful Features
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
              Everything You Need
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
              Built with intelligence at its core to make community help
              seamless.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Brain className="h-5 w-5" />,
                title: "AI Smart Matching",
                description:
                  "Our AI analyzes skills, availability, and past performance to find your perfect match.",
              },
              {
                icon: <Shield className="h-5 w-5" />,
                title: "Trust Score System",
                description:
                  "Every interaction builds trust. Verified profiles and community ratings ensure quality.",
              },
              {
                icon: <MessageSquare className="h-5 w-5" />,
                title: "Real-time Messaging",
                description:
                  "Built-in chat with file sharing, code snippets, and screen sharing support.",
              },
              {
                icon: <Star className="h-5 w-5" />,
                title: "Badge & Leaderboard",
                description:
                  "Earn achievements, climb ranks, and get recognized for your contributions.",
              },
              {
                icon: <Clock className="h-5 w-5" />,
                title: "Quick Response",
                description:
                  "Average response time under 15 minutes. Get help when you need it most.",
              },
              {
                icon: <Lightbulb className="h-5 w-5" />,
                title: "50+ Skill Categories",
                description:
                  "From web development to design, data science to DevOps — we've got you covered.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-border bg-card hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-gradient-to-br from-accent/10 to-purple-500/10 text-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-20 sm:py-28 bg-neutral-50 dark:bg-neutral-900/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 text-sm font-medium mb-4">
              <Heart className="h-3.5 w-3.5" />
              Loved by Users
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
              What Our Community Says
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Chen",
                role: "Full-Stack Developer",
                quote:
                  "I helped 12 people fix their React bugs in one week. The AI matching is incredibly accurate — it connected me with people who needed exactly my skill set.",
                rating: 5,
              },
              {
                name: "Marcus Rodriguez",
                role: "UI/UX Designer",
                quote:
                  "As a beginner developer, getting help here was a game-changer. Found a mentor in minutes who walked me through my entire deployment issue.",
                rating: 5,
              },
              {
                name: "Ayesha Patel",
                role: "Data Science Student",
                quote:
                  "The trust score system gives me confidence that I'm learning from verified experts. The leaderboard makes helping others genuinely fun and rewarding.",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-purple-600 to-pink-500 opacity-[0.03] dark:opacity-[0.06]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-accent/10 mb-8">
            <Brain className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-neutral-900 dark:text-white tracking-tight">
            Ready to Make a{" "}
            <span className="gradient-text">Difference</span>?
          </h2>
          <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
            Join thousands of people who are already helping each other grow.
            Your skills can change someone&apos;s day — starting today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="animate-glow gap-2 text-base px-8 py-3.5 rounded-xl"
              >
                Create Free Account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button
                variant="secondary"
                size="lg"
                className="text-base px-8 py-3.5 rounded-xl"
              >
                Sign In to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center">
                  <Brain className="h-4.5 w-4.5 text-white" />
                </div>
                <span className="text-lg font-bold">
                  Helplytics <span className="gradient-text">AI</span>
                </span>
              </Link>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                AI-powered community help platform. Built for SMIT Grand Coding
                Night 2026.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-white mb-4">
                Product
              </h4>
              <ul className="space-y-2.5">
                {["Features", "How It Works", "Leaderboard", "AI Center"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-white mb-4">
                Community
              </h4>
              <ul className="space-y-2.5">
                {["Explore Requests", "Become a Helper", "Badges", "Events"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-neutral-900 dark:text-white mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {["About", "Blog", "Careers", "Contact"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              &copy; 2026 Helplytics AI. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent transition-colors"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent transition-colors"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent transition-colors"
              >
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
