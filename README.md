# ACKO Claims Tab - V2 Prototype

[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://your-username.github.io/claims-journey-prototype)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Contributors](https://img.shields.io/github/contributors/your-username/claims-journey-prototype)](https://github.com/your-username/claims-journey-prototype/graphs/contributors)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Interactive HTML/CSS/JS prototype matching the high-fidelity mockups for the ACKO Claims tab with dynamic content system and policy-aware claim education.

🎯 **[Live Demo](https://your-username.github.io/claims-journey-prototype)** | 📋 **[Contributing Guide](CONTRIBUTING.md)**

## Quick Start

Open `index.html` in any modern browser, or run:

```bash
open index.html
```

## Files

| File | Purpose |
|------|---------|
| `index.html` | UI markup (both states) |
| `styles.css` | Design system + all components |
| `script.js` | Interactivity, carousel, state management |
| `content-schema.js` | LOB x Claim Type x Stage x Tab content data |

## Two States

**Active Claims** (default): Status card with progress timeline, content carousel, file another claim CTA, past claims list.

**No Active Claims**: Hero CTA to file a claim, policy-aware claim type education with FAQs and step guides, past claims history.

## Architecture Overview

The prototype implements a sophisticated two-state system with dynamic content delivery:

```mermaid
flowchart TD
    User[User] --> ClaimsTab[Claims Tab]
    ClaimsTab --> ActiveState[Active Claims State]
    ClaimsTab --> NoClaimsState[No Active Claims State]
    
    ActiveState --> StatusCard[Status Card with Timeline]
    ActiveState --> ContentCarousel[Dynamic Content Carousel]
    ActiveState --> AskChat[Ask Chat CTA]
    ActiveState --> FileAnother[File Another Claim]
    
    NoClaimsState --> HeroCTA[File New Claim CTA]
    NoClaimsState --> PolicyAware[Policy-Aware Education]
    NoClaimsState --> PastClaims[Past Claims History]
    
    ContentCarousel --> ContentSchema[Content Schema System]
    PolicyAware --> InactiveSchema[Inactive Content Schema]
    
    ContentSchema --> LOBMapping["LOB × Claim Type × Stage → 3 Tabs"]
    InactiveSchema --> PolicyMapping["User Policies → Claim Type Education"]
```

### Key Features

- **Dynamic Content System**: Content adapts based on LOB, claim type, and stage
- **Policy-Aware Education**: Pre-claim education shows only relevant claim types
- **3-Tier Fallback**: Specific → LOB default → Universal content fallback
- **Touch & Keyboard Navigation**: Optimized for both mobile and desktop
- **Expandable Content Schema**: Easy to add new LOBs and claim types

## Demo Controls

### Desktop (Keyboard Shortcuts)

| Shortcut | Action |
|----------|--------|
| `Alt + A` | Switch to Active Claims |
| `Alt + N` | Switch to No Active Claims |
| `Alt + 1-5` | Change claim stage (Filed / Documents / Review / Survey / Settlement) |
| `Alt + Q/W/E/R` | Switch LOB context (Auto Accident / Auto Theft / Health / Travel) |
| `Alt + P` | Cycle user policy profiles for no-claims state |
| `Esc` | Close modal |

### Mobile (Console API)

Open browser dev tools and use these commands:

```javascript
// Switch states
switchToActive()
switchToNoClaims()

// Change claim context
setClaim('auto', 'theft', 'filed')
setClaim('health', 'cashless', 'review')
setClaim('travel', '_default', 'survey')

// Change user policy profile
setUserPolicies(['auto', 'health'])
setUserPolicies(['travel', 'twowheeler'])

// Change stage
setStage('settlement')
```

### User Profile Scenarios

Test different user contexts by cycling through these profiles with `Alt+P`:

1. **Auto + Health** - Most common user (default)
2. **Auto only** - Single vehicle owner
3. **Health only** - Health insurance customer
4. **Travel only** - Frequent traveler
5. **Two-Wheeler only** - Scooter/motorcycle owner
6. **Auto + Health + Travel** - Comprehensive coverage
7. **All policies** - Enterprise or family account

## Content Schema

The content layer carousel is driven by `content-schema.js`, which maps:

**LOB** (auto, health, travel, twowheeler) x **Claim Type** (accident, theft, cashless, etc.) x **Stage** (filed, documents, review, survey, settlement) -> **3 tabs** (What's happening, What's next, Good to know)

3-tier fallback: Specific -> LOB default -> Universal default.

## Design Tokens

- Background: `#F5F2ED` (warm cream)
- Primary: `#5B21B6` (deep purple)
- Status badge: `#E85D3A` (coral)
- Settled: `#16A34A` (green)
- Cards: `#FFFFFF` with subtle shadows

## Development

### Local Setup

```bash
# Clone the repository
git clone https://github.com/your-username/claims-journey-prototype.git
cd claims-journey-prototype

# Open in browser (no build process needed)
open index.html
```

### Project Structure

```
claims-journey-prototype/
├── index.html              # Main UI markup
├── styles.css              # Design system & components
├── script.js               # Interactivity & state management  
├── content-schema.js       # Dynamic content data
├── README.md               # This file
├── CONTRIBUTING.md         # Contribution guidelines
└── .gitignore             # Git ignore rules
```

### Adding New Content

**New LOBs (Lines of Business):**
1. Add entries to both `CONTENT_SCHEMA` and `INACTIVE_CONTENT_SCHEMA`
2. Update policy metadata and icons in `script.js`
3. Test all content paths and fallbacks

**New Claim Types:**
1. Follow existing structure in `content-schema.js`
2. Ensure 3-tier fallback system works
3. Add appropriate icons and styling
4. Test demo controls

### Technology Stack

- **Frontend**: Pure HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Icons**: Inline SVG with Feather Icons style
- **Design**: Mobile-first responsive design
- **State Management**: Vanilla JS with object-based state
- **Content**: JSON-based schema with fallback system

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Quick Contribution Checklist

- [ ] Fork the repository
- [ ] Create a feature branch (`git checkout -b feature/amazing-feature`)
- [ ] Make your changes
- [ ] Test on multiple browsers and devices
- [ ] Update documentation if needed
- [ ] Submit a pull request

### Reporting Issues

- Use the issue templates for bug reports and feature requests
- Include browser/device information for bugs
- Add screenshots or recordings when helpful

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Design system inspired by modern mobile insurance apps
- Built for ACKO's claims journey improvement initiative
- Icons adapted from Feather Icons
- Responsive design patterns following mobile-first principles
