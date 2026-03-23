# ✦ Luminary AI Studio
### Premium AI-Powered Website Content Platform

---

## 📁 Project Structure

```
luminary-ai/
├── index.html              ← Entry point (redirects to login)
├── css/
│   └── style.css           ← Complete design system & global styles
├── js/
│   └── app.js              ← Shared JS utilities & API caller
└── pages/
    ├── login.html          ← Login / Signup / Forgot Password
    ├── landing.html        ← Public marketing homepage
    ├── dashboard.html      ← Main dashboard with stats & projects
    ├── generator.html      ← AI content generator (main feature)
    ├── projects.html       ← All projects with search & filters
    ├── api.html            ← API keys, endpoints, code examples
    └── settings.html       ← Account, preferences, billing, security
```

---

## 🚀 Pages Overview

| Page | File | Description |
|------|------|-------------|
| **Login** | `login.html` | Split-panel with Sign In, Sign Up, Forgot Password |
| **Landing** | `landing.html` | Full marketing page — hero, features, pricing, testimonials |
| **Dashboard** | `dashboard.html` | Stats, recent projects, activity chart, quick actions |
| **Generator** | `generator.html` | Split-panel AI generator with live Claude API integration |
| **Projects** | `projects.html` | Grid view with search, filters, and project management |
| **API** | `api.html` | Developer portal — keys, endpoints, code samples, heatmap |
| **Settings** | `settings.html` | Profile, preferences, notifications, billing, security |

---

## 🎨 Design System

### Colors
- **Primary Gold**: `#C9A84C` — accents, CTAs, active states
- **Obsidian**: `#080810` — base background
- **Ivory**: `#F8F5EE` — text primary
- **Teal** / **Rose** — success / error semantic colors

### Typography
- **Display**: Cormorant Garamond (serif) — headings, numbers, brand
- **UI**: Outfit (sans-serif) — body, labels, buttons

### Key CSS Variables
```css
--gold: #C9A84C
--obsidian: #080810
--obs-2: #141422      /* Card backgrounds */
--text-primary: #F0ECD8
--text-muted: #8A8270
--nav-h: 72px
--sidebar-w: 270px
--r-lg: 20px          /* Card border radius */
```

---

## ⚡ AI Integration

The **Generator page** calls the Anthropic Claude API directly:

```javascript
const res = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }]
  })
});
```

The AI generates structured JSON content for:
- **Homepage** — Headline, Value Proposition, Why Choose Us
- **About** — Story, Mission, Team
- **Services** — Introduction + 3 service descriptions
- **CTA** — Primary CTA, Contact, Social Proof
- **FAQ** — 3 common questions with answers
- **Testimonials** — 3 customer reviews

---

## 🔧 How to Use

1. Open `index.html` in your browser
2. Sign In (any email/password works — demo mode)
3. Explore the Dashboard
4. Click **Generator** — enter your business details and generate!

**Note:** For real API calls to work, the Claude API requires a valid API key. The generator uses direct browser-to-API calls via the Anthropic web interface proxy.

---

## ✦ Features Implemented

- [x] Login / Signup / Forgot Password with validation
- [x] Password strength meter
- [x] Social login buttons (Google, GitHub)
- [x] Split-panel marketing landing page
- [x] Animated stats dashboard with live number animation
- [x] Activity bar chart with tooltips
- [x] Circular usage progress ring
- [x] Project card grid with filtering & search
- [x] AI Generator with business type selector
- [x] Live tone detection badge
- [x] Page selector checkboxes
- [x] Tabbed output with copy functionality
- [x] API key manager (create, reveal, revoke)
- [x] Usage heatmap (28-day)
- [x] API endpoint reference with expandable docs
- [x] Multi-language code examples (JS, Python, cURL)
- [x] Settings with 5 tabbed sections
- [x] Toggle switches, color picker, form validation
- [x] Toast notification system
- [x] Modal dialogs
- [x] Cursor glow effect
- [x] Smooth animations & transitions
- [x] Fully responsive (mobile-ready)
- [x] Gold scrollbar styling
- [x] Text selection styling

---

*Built with Luminary AI Studio design system — Obsidian dark theme with 24-carat gold accents.*
