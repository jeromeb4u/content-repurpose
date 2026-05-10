'use client'

import { useState } from 'react'
import {
  Zap, Upload, Sparkles, Share2, Twitter, Linkedin, Mail, Video,
  Hash, LayoutGrid, Type, FileText, Check, Copy, Menu, X,
  Star, Clock, Users, ArrowRight, ExternalLink
} from 'lucide-react'

// ─── NavBar ───────────────────────────────────────────────
function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-text">ContentRepurpose</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted hover:text-text transition-colors text-sm font-medium">Features</a>
          <a href="#pricing" className="text-muted hover:text-text transition-colors text-sm font-medium">Pricing</a>
          <a href="#" className="text-muted hover:text-text transition-colors text-sm font-medium">Login</a>
          <button className="bg-primary hover:shadow-[0_0_20px_rgba(244,63,94,0.5)] text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300">
            Try Free
          </button>
        </div>

        <button className="md:hidden text-text" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-border px-6 py-4 flex flex-col gap-4">
          <a href="#features" className="text-muted hover:text-text text-sm" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#pricing" className="text-muted hover:text-text text-sm" onClick={() => setMenuOpen(false)}>Pricing</a>
          <a href="#" className="text-muted hover:text-text text-sm">Login</a>
          <button className="bg-primary text-white text-sm font-semibold px-5 py-2 rounded-full w-fit">
            Try Free
          </button>
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-6">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-muted text-sm">AI-powered content repurposing</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-text leading-tight mb-6">
          One piece of content.<br />
          <span className="text-primary">Every platform.</span><br />
          Zero grinding.
        </h1>

        <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Paste a URL or upload a transcript. Get back 10 tweets, 5 LinkedIn posts, 1 newsletter draft, and 1 video short — fully formatted and ready to post.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-primary hover:shadow-[0_0_30px_rgba(244,63,94,0.6)] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 text-lg">
            Start Creating Free <ArrowRight className="w-5 h-5" />
          </button>
          <a href="#demo" className="border border-border hover:border-primary text-muted hover:text-text font-medium px-8 py-4 rounded-full transition-all duration-300">
            See Demo
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Demo ─────────────────────────────────────────────────
function Demo() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [showOutput, setShowOutput] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const handleRepurpose = () => {
    if (!url.trim()) return
    setLoading(true)
    setShowOutput(false)
    setTimeout(() => {
      setLoading(false)
      setShowOutput(true)
    }, 2000)
  }

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  const tweets = [
    { id: 't1', handle: '@janedoe', text: 'Just discovered that writing 1 blog post can fuel your entire content calendar for weeks. Here\'s how I do it without burning out:' },
    { id: 't2', handle: '@janedoe', text: 'Thread: The secret isn\'t volume. It\'s structure. Break your long-form into atomic ideas, then format each for the platform it lives on best.' },
    { id: 't3', handle: '@janedoe', text: 'The result? More reach, less work, zero creative blocks. This single shift doubled my engagement in 30 days. (Full breakdown below)' },
  ]

  const linkedinPost = {
    handle: 'Jane Doe',
    text: 'Most creators treat every platform the same. They shouldn\'t.\n\nA LinkedIn post thrives on nuance. A tweet thrives on punch. A newsletter thrives on depth.\n\nSame idea. Three different art forms.\n\nThe creators who win aren\'t writing more — they\'re repurposing smarter.\n\nWhat\'s one piece of content you\'d love to multiply?'
  }

  const newsletter = {
    handle: 'Jane\'s Creative Corner',
    text: 'Hi there,\n\nThis week I turned one blog post into 16 pieces of content. Here\'s the system:\n\n1. Identify the core idea\n2. Extract 3 tweet-sized hooks\n3. Expand one angle for LinkedIn\n4. Pick a counter-intuitive take for the newsletter\n5. Leave the rest for next week\n\nSimple. Repeatable. Effective.\n\nMore of this in the next edition.\n\n\n— Jane'
  }

  return (
    <section id="demo" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">See it in action</h2>
          <p className="text-muted">Paste any blog URL or transcript below. Watch the magic in 60 seconds.</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRepurpose()}
              placeholder="Paste a blog URL or transcript..."
              className="flex-1 bg-background border border-border rounded-xl px-4 py-3 text-text placeholder:text-muted focus:outline-none focus:border-primary transition-colors"
            />
            <button
              onClick={handleRepurpose}
              disabled={loading || !url.trim()}
              className="bg-primary hover:shadow-[0_0_20px_rgba(244,63,94,0.5)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Repurposing...
                </>
              ) : (
                <>Repurpose <Sparkles className="w-5 h-5" /></>
              )}
            </button>
          </div>

          {showOutput && (
            <div className="grid md:grid-cols-3 gap-4">
              {/* Twitter */}
              <div className="bg-background border border-border rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 mb-2">
                  <Twitter className="w-4 h-4 text-primary" />
                  <span className="text-text font-semibold text-sm">Twitter / X</span>
                </div>
                {tweets.map((t) => (
                  <div key={t.id} className="bg-surface border border-border rounded-lg p-3 relative group">
                    <p className="text-xs text-muted mb-1">{t.handle}</p>
                    <p className="text-sm text-text">{t.text}</p>
                    <button
                      onClick={() => handleCopy(t.id, t.text)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      {copied === t.id ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-muted" />}
                    </button>
                  </div>
                ))}
              </div>

              {/* LinkedIn */}
              <div className="bg-background border border-border rounded-xl p-4 relative group">
                <div className="flex items-center gap-2 mb-2">
                  <Linkedin className="w-4 h-4 text-secondary" />
                  <span className="text-text font-semibold text-sm">LinkedIn</span>
                </div>
                <p className="text-xs text-muted mb-1">{linkedinPost.handle}</p>
                <p className="text-sm text-text whitespace-pre-line">{linkedinPost.text}</p>
                <button
                  onClick={() => handleCopy('li', linkedinPost.text)}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {copied === 'li' ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-muted" />}
                </button>
              </div>

              {/* Newsletter */}
              <div className="bg-background border border-border rounded-xl p-4 relative group">
                <div className="flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4 text-success" />
                  <span className="text-text font-semibold text-sm">Newsletter</span>
                </div>
                <p className="text-xs text-muted mb-1">{newsletter.handle}</p>
                <p className="text-sm text-text whitespace-pre-line">{newsletter.text}</p>
                <button
                  onClick={() => handleCopy('news', newsletter.text)}
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {copied === 'news' ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4 text-muted" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// ─── Features ─────────────────────────────────────────────
const features = [
  { icon: LayoutGrid, title: 'Multi-Platform Output', desc: 'Get 10 tweets, 5 LinkedIn posts, a newsletter draft, and a video short script from every single input.' },
  { icon: Type, title: 'Platform-Specific Formatting', desc: 'Every format is optimized for its platform — character limits, line breaks, hooks, and CTAs built in.' },
  { icon: Twitter, title: 'Thread Generator', desc: 'Transform any idea into a viral-ready Twitter thread with numbered hooks and a compelling narrative arc.' },
  { icon: Mail, title: 'Newsletter Draft', desc: 'Long-form ideas become engaging email drafts with subject lines, personal tone, and clear CTAs.' },
  { icon: Video, title: 'Video Hook Extractor', desc: 'Pulls the most engaging angle from your content and crafts a short-form video hook/script.' },
  { icon: Hash, title: 'Hashtag Bundle', desc: 'Every output comes with platform-specific hashtags that boost discoverability without looking spammy.' },
]

function Features() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Everything you need to dominate every platform</h2>
          <p className="text-muted text-lg">One input. Full content army. Zero copy-pasting.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-surface border border-border rounded-2xl p-6 hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-text font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ──────────────────────────────────────────
const steps = [
  { icon: Upload, title: 'Paste or Upload', desc: 'Drop a blog URL, paste a transcript, or upload your content file. Takes 10 seconds.' },
  { icon: Sparkles, title: 'AI Repurposes', desc: 'Our AI analyzes your content, extracts key ideas, and formats them for every platform in under 60 seconds.' },
  { icon: Share2, title: 'Copy & Post', desc: 'Browse your optimized content cards. Copy with one click. Post directly to each platform.' },
]

function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-surface/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">How it works</h2>
          <p className="text-muted text-lg">Three steps from one idea to a full content army.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center relative">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <div className="absolute top-8 left-[calc(50%+2rem)] hidden md:block w-[calc(100%-4rem)] border-t border-dashed border-border/50" style={{ display: i < steps.length - 1 ? 'block' : 'none' }} />
              <span className="text-primary text-sm font-bold mb-2 block">Step {i + 1}</span>
              <h3 className="text-text font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-muted text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Stats ──────────────────────────────────────────────────
const stats = [
  { icon: Users, value: '50,000+', label: 'Creators' },
  { icon: Zap, value: '1M+', label: 'Repurposes Done' },
  { icon: Clock, value: '60s', label: 'Avg Time' },
  { icon: Star, value: '4.9★', label: 'Creator Rating' },
]

function StatsBar() {
  return (
    <section className="py-16 px-6 border-y border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <s.icon className="w-6 h-6 text-primary mx-auto mb-2" />
            <div className="text-3xl font-bold text-text">{s.value}</div>
            <div className="text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Testimonials ────────────────────────────────────────────
const testimonials = [
  {
    quote: 'I used to spend 3 hours every Monday repurposing my blog post. Now I do it in 60 seconds and the quality is actually better. This is the tool I didn\'t know I needed.',
    name: 'Sarah Chen',
    handle: '@sarahchen_ux',
    avatar: 'SC'
  },
  {
    quote: 'My YouTube views tripled when I started posting thread summaries. ContentRepurpose AI makes it stupidly easy to turn one video into a full week of social content.',
    name: 'Marcus Webb',
    handle: '@marcuswebb_mkts',
    avatar: 'MW'
  },
  {
    quote: 'I run a newsletter with 12k subscribers. ContentRepurpose lets me hit every platform without hiring a social media manager. The LinkedIn posts alone are worth the subscription.',
    name: 'Priya Nair',
    handle: '@priyanair_writes',
    avatar: 'PN'
  },
]

function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Creators who stopped grinding</h2>
          <p className="text-muted text-lg">Join thousands of creators who reclaimed their time.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.handle} className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-text text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-text font-semibold text-sm">{t.name}</p>
                  <p className="text-muted text-xs">{t.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Pricing ────────────────────────────────────────────────
const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    desc: 'Perfect for trying things out.',
    features: ['5 repurposes / month', 'Twitter & LinkedIn formats', 'Basic hashtag suggestions', 'No credit card required'],
    cta: 'Get Started Free',
    highlight: false,
  },
  {
    name: 'Creator',
    price: '$19',
    period: '/mo',
    desc: 'For creators serious about growth.',
    features: ['50 repurposes / month', 'All platform formats', 'Newsletter drafts', 'Video hook extraction', 'Priority processing', 'Advanced hashtags'],
    cta: 'Start Creating',
    highlight: true,
  },
  {
    name: 'Studio',
    price: '$49',
    period: '/mo',
    desc: 'Unlimited for teams and power users.',
    features: ['Unlimited repurposes', 'Everything in Creator', 'Team collaboration', 'API access', 'Custom brand voice', 'Analytics dashboard'],
    cta: 'Go Unlimited',
    highlight: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Simple, honest pricing</h2>
          <p className="text-muted text-lg">Start free. Upgrade when you're ready.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-6 relative ${p.highlight
                  ? 'bg-surface border-2 border-primary shadow-[0_0_40px_rgba(244,63,94,0.2)]'
                  : 'bg-surface border border-border'
                }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-text font-semibold text-lg mb-1">{p.name}</h3>
              <p className="text-muted text-sm mb-4">{p.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-text">{p.price}</span>
                <span className="text-muted">{p.period}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text">
                    <Check className="w-4 h-4 text-success shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-full font-semibold text-sm transition-all duration-300 ${p.highlight
                    ? 'bg-primary hover:shadow-[0_0_20px_rgba(244,63,94,0.5)] text-white'
                    : 'border border-border hover:border-primary text-text'
                  }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA ─────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-text mb-6">Ready to stop grinding?</h2>
        <p className="text-muted text-lg mb-8">Join 50,000+ creators who are already repurposing smarter — not harder.</p>
        <button className="bg-primary hover:shadow-[0_0_30px_rgba(244,63,94,0.6)] text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 flex items-center gap-2 text-lg mx-auto">
          Start Repurposing Free <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  )
}

// ─── Footer ──────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-text">ContentRepurpose</span>
            </div>
            <p className="text-muted text-sm">One piece of content. Every platform. Zero grinding.</p>
          </div>

          <div>
            <h4 className="text-text font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-muted hover:text-text text-sm transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-muted hover:text-text text-sm transition-colors">Pricing</a></li>
              <li><a href="#demo" className="text-muted hover:text-text text-sm transition-colors">Demo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-text font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted hover:text-text text-sm transition-colors">Blog</a></li>
              <li><a href="#" className="text-muted hover:text-text text-sm transition-colors">Privacy</a></li>
              <li><a href="#" className="text-muted hover:text-text text-sm transition-colors">Terms</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-text font-semibold text-sm mb-4">Connect</h4>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary transition-colors">
                <Twitter className="w-4 h-4 text-muted" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary transition-colors">
                <Linkedin className="w-4 h-4 text-muted" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-surface border border-border flex items-center justify-center hover:border-primary transition-colors">
                <ExternalLink className="w-4 h-4 text-muted" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted text-sm">© 2026 ContentRepurpose AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// ─── Page ────────────────────────────────────────────────────
export default function Home() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <Demo />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  )
}
