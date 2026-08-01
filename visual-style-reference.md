# Visual Style Reference

Source: mobile todo / daily tasks mockup (screenshot reference)

## Core Aesthetic

- **Style name:** Soft Pastel Productivity / Soft UI Minimalism
- **Design philosophy:** Organize the day with calm pastel surfaces, generous whitespace, and soft geometry so tasks feel approachable without losing scanability.
- **Key influences:** Soft UI / neumorphic-lite mobile productivity (Todoist–Notion clarity) × iOS Human Interface cues (large radii, outline icons, SF-like sans) × category-tinted cards

---

## Color Palette

**Total unique colors used as system tokens: ~14**

| Color name | Hex | Usage |
|---|---|---|
| Page mist | `#F5F6F8` | App background |
| Surface white | `#FFFFFF` | Cards, bottom nav, day chips |
| Ink primary | `#111827` | Headlines, task titles |
| Ink secondary | `#6B7280` | Dates, due/priority meta, inactive nav labels |
| Ink muted | `#9CA3AF` | Timeline hour labels, quiet chrome |
| Accent purple | `#8B5CF6` | Active day border, active home icon, FAB `+`, progress start, freelance tag text |
| Accent purple soft | `#F3E8FF` / `#EDE9FE` | Progress card wash, freelance card & tag fills |
| Accent blue | `#60A5FA` / `#3B82F6` | Progress end, invoices meta/tag text |
| Accent blue soft | `#EFF6FF` / `#DBEAFE` | Invoices card & tag fills |
| Accent mint | `#10B981` | Shopping tag text |
| Accent mint soft | `#F0FDF4` / `#DCFCE7` | Shopping card & tag fills |
| Progress track | `#E5E7EB` | Unfilled progress bar rail |
| Now marker | `#EF4444` | Current-time dashed rule |
| Hairline / timeline | `#D1D5DB` | Vertical dotted timeline |

**Contrast & tension**

- Soft pastel card fills vs. bold near-black titles → content wins over chrome
- One sharp signal (red “now” line) against an otherwise cool purple–blue–mint system
- Purple is the interactive brand accent; blue/mint are categorical, not primary CTAs

---

## Typography System

- **Family type:** Geometric / neo-grotesque sans (SF Pro / Inter / Poppins class). No serif, no display face.
- **Headlines:** Bold / semibold, dark ink (`#111827`)
  - Screen / section titles (~20–24px): “Daily tasks”
  - Card titles (~16–17px semibold): task names
  - Summary title (~15–16px semibold): “Today tasks”
- **Body / secondary:** Regular weight, medium grey (`#6B7280`), ~12–13px
  - Date line under summary
  - Due time + priority row
  - Nav labels under icons
- **Meta / micro:** ~11–12px for timeline hours, tag labels, “View all”
- **Hierarchy structure**
  1. Section headline (“Daily tasks”)
  2. Task title inside card
  3. Summary “Today tasks” + progress %
  4. Meta row (due / priority)
  5. Category pill + chrome (hours, nav labels)
- **Special considerations**
  - Single-language Latin UI in reference; no bilingual split
  - No monospace
  - Progress percentage uses same sans, semibold, sits opposite the date for balance
  - Avoid default “AI purple landing” excess: purple is accent, not full-page theme wash

---

## Key Design Elements

### Textures and treatments

- Flat soft UI: light grey page, white/pastel raised cards, **no heavy multi-layer shadows**
- Cards use very light elevation (soft shadow or none) and large corner radii (~16–20px)
- Progress fill = horizontal purple→blue gradient inside a pill track
- Summary card = pale lavender→sky wash, not a hard solid

### Graphic elements

- **Week strip:** equal day chips; selected day = square/rounded rect with **purple stroke**, not fill-only
- **Vertical timeline:** dotted grey axis + hour labels left of cards
- **Now indicator:** horizontal **red dashed** line crossing timeline + first card (~current time)
- **Category pills:** small rounded tags, tinted fill + saturated label text
- **Meta icons:** thin outline clock (due) and sparkle/diamond (priority)
- **FAB:** oversized circular purple `+` centered on bottom nav, overlapping the bar

### Layout structure and grid

- Mobile single column, generous horizontal padding
- Top → bottom stack:
  1. Horizontal day scroller
  2. Progress / “Today tasks” summary card
  3. “Daily tasks” header + “View all”
  4. Timeline + stacked task cards
  5. Fixed bottom tab bar (5 zones)
- Cards align to a content column right of the time axis
- High whitespace between major blocks; cards sit close enough to read as one list

### Unique stylistic choices

- Category communicated by **whole-card pastel tint**, not only a left border
- Time is structural (axis + now line), not only metadata text
- Center nav action elevated as primary creation affordance
- Selected day uses border emphasis; unselected days stay quiet grey text on white

---

## Visual Concept

- **Conceptual bridge:** A calm day planner where color encodes *what kind of work* and geometry/time encodes *when*, so the user scans by category and by hour without dense chrome.
- **Element relationships:** Week strip sets temporal context → progress card answers “how far through today?” → timeline cards answer “what’s next?” → FAB answers “add now.”
- **Ideal use cases:** Personal daily todo / schedule MVP on mobile web; day-centric task review; light category tagging; progress-at-a-glance home screen.

**Distinctive signature to preserve**

1. Pastel category cards + purple interactive accent  
2. Timeline + red dashed “now” line  
3. Soft progress gradient card  
4. Floating purple center FAB on a 5-item tab bar  

**Do not flatten into:** plain white list + purple buttons only, dark mode default, newspaper/hairline editorial layout, or cream/terracotta serif branding.
