export const site = {
  name: "BlackOut Trades",
  tagline: "Trade. Execute. Dominate.",
  description:
    "We’re building more than a chat room — a serious trading community on Discord where operators share flow, levels, and execution in real time.",
  logo: "/brand-b.png",
  heroImage: "/hero-b.png",
  whopLogo: "/whop-logo.jpg",
  discordInvite: "https://discord.gg/2SJN9jx8S",
  whopUrl: "https://whop.com/blackout-2d9c/",
  networkUrl: "https://www.networkyournetworth.com/",
  marquee: [
    "DAY TRADING",
    "SWINGS",
    "LEAPs",
    "LIVE FLOW",
    "LEVELS",
    "EXECUTION",
    "COMMUNITY",
    "ACCOUNTABILITY",
    "DISCORD",
    "WHOP",
  ],
  focusScroll: ["OPTIONS TRADING", "SWING TRADES", "WHEEL THEORY"],
  tradingStyles: [
    {
      id: "day",
      icon: "bolt",
      title: "Day Trading",
      tag: "Intraday",
      description:
        "Fast tape, tight risk, same-day execution. We break down openings, momentum, and reversals while markets are live — not after the bell.",
      meta: { hold: "Minutes–hours", risk: "High" },
    },
    {
      id: "options",
      icon: "chart",
      title: "Options Trading",
      tag: "Calls & puts",
      description:
        "Strikes, expirations, and flow — how to read the chain, size the trade, and manage it once you're in.",
      meta: { hold: "Hours–weeks", risk: "High" },
    },
    {
      id: "swing",
      icon: "wave",
      title: "Swing Trades",
      tag: "Multi-day",
      description:
        "Hold the move, not the noise. Swing setups with clear invalidation, weekly levels, and patience baked into every plan.",
      meta: { hold: "Days–weeks", risk: "Medium" },
    },
    {
      id: "wheel",
      icon: "cycle",
      title: "The Wheel Theory",
      tag: "Income strategy",
      description:
        "Sell cash-secured puts, take assignment, sell covered calls — repeat. We walk through strike selection and when to roll.",
      meta: { hold: "Weeks", risk: "Moderate" },
    },
    {
      id: "leaps",
      icon: "clock",
      title: "LEAPs",
      tag: "Long-dated options",
      description:
        "Defined-risk exposure with time on your side. We discuss structure, Greeks context, and how LEAPs fit a broader portfolio — education first.",
      meta: { hold: "Months+", risk: "Defined" },
    },
    {
      id: "crypto",
      icon: "coin",
      title: "Crypto",
      tag: "On-chain",
      description:
        "Majors and on-chain plays, including $NETWORK. Liquidity, volatility, and position sizing for a market that never closes.",
      meta: { hold: "24/7", risk: "Very high" },
    },
  ],
  community: {
    headline: "A trading desk, not a signal feed.",
    subhead:
      "BlackOut brings active traders together on Discord to work the session in real time — live voice, shared screens, and candid trade breakdowns, all built around a disciplined process.",
    pillars: [
      { title: "Real-time collaboration", text: "Market flow, key levels, and trade discussion in one place, as the session unfolds." },
      { title: "No hype, no noise", text: "No inflated P&L or lifestyle marketing — just process, risk management, and honest analysis." },
      { title: "Full transparency", text: "Members share setups, mistakes, and results openly. Accountability is how we improve." },
      { title: "Continuous development", text: "From your first chart to long-dated options, grow alongside traders who execute with discipline." },
    ],
    callout: "Pull up. Plug in. Build with us.",
  },
  features: [
    {
      title: "Live market flow",
      description:
        "Real-time commentary and structure so you know what matters before you click buy or sell.",
    },
    {
      title: "Levels & setups",
      description:
        "Clear zones, invalidation, and context — not random alerts. Trade with a plan.",
    },
    {
      title: "Operator culture",
      description:
        "Serious traders, zero noise. Ask questions, debate thesis, and sharpen execution together.",
    },
    {
      title: "Membership perks",
      description:
        "Unlock premium channels, deeper breakdowns, and member-only resources on Whop.",
    },
  ],
  faq: [
    {
      question: "Is this financial advice?",
      answer:
        "No. Everything shared is for education and discussion only. You are responsible for your own trading decisions.",
    },
    {
      question: "Do you cover day trading and swings?",
      answer:
        "Yes. We discuss day trading, swing trades, and LEAPs — how each fits different timeframes, risk, and conviction.",
    },
    {
      question: "How do I join Discord?",
      answer:
        "Click Join Discord on this page. You’ll land in the server — follow any onboarding steps pinned in the welcome channel.",
    },
    {
      question: "What do I get on Whop?",
      answer:
        "Paid tiers unlock premium content and channels. Visit the Whop store for current plans and pricing.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Memberships are managed through Whop. Cancel or change your plan from your Whop account settings.",
    },
  ],
  contactEmail: "support@blackouttrades.com",
  social: {} as Record<string, string>,
  disclaimer:
    "BlackOut Trades provides educational content and community discussion only. Nothing on this site or in our channels constitutes financial, investment, or legal advice. Trading involves substantial risk of loss.",
} as const;
