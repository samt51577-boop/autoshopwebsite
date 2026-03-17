# Customer Journey — Browsing the Automotive Enhancement Website

> **Scenario:** I'm just a regular person. My car's got some rust bubbling up on the rear quarter panel, the paint's fading, and honestly the whole thing just needs some love. I Googled "car restoration near me" and this website popped up. Here's what happened when I started clicking around.

---

## 1. 🏠 Landing on the Homepage

**First impression:** The site loads and I see *"Precision Automotive Restoration and Installation"* — straight to the point. It says "Professional automotive enhancement services" which tells me these guys aren't just running a hose in a parking lot. There's a big **"Book Now"** button right there. I'm tempted, but I want to look around first before I commit to anything.

**Response from API:**
```json
{
  "pageTitle": "Precision automotive restoration and installation",
  "pageMainContent": "Professional automotive enhancement services.",
  "pagePrimaryAction": "Book Now"
}
```

---

## 2. 🧽 Clicking into Detailing & Protection

**Why I clicked here first:** My car honestly just needs a good cleaning. The paint looks dull and I've heard about ceramic coating from a buddy at work. I want to see what options they have.

**What I found:** They've got three tiers — **Basic Wash**, **Paint Correction**, and **Ceramic Coating**. That's perfect because I can start with a paint correction to fix the fading and maybe add ceramic coating on top to protect it going forward. Another **"Book Now"** button here. I'm warming up to these guys but I noticed something else in the nav...

**Response from API:**
```json
{
  "pageTitle": "Maintaining Brilliance: Detailing & Protection",
  "pageMainContent": "Tiers include Basic Wash, Paint Correction, and Ceramic Coating.",
  "pagePrimaryAction": "Book Now"
}
```

---

## 3. 🔴 Laser Removal — Wait, What?

**Why I clicked here:** Honestly? Curiosity. I've never heard of laser removal for cars. I thought lasers were for tattoos and eye surgery, not rust on a 2018 Camry.

**What I found:** *"Revolutionizing Restoration: Laser Removal"* — they say it's **faster and significantly cleaner than sanding.** That's huge for me because I was dreading the idea of someone grinding down my car with sandpaper and leaving it looking patchy. If they can laser off the rust and old paint without all that mess, I'm genuinely interested. There's a **"View Services"** button to dig deeper.

**Response from API:**
```json
{
  "pageTitle": "Revolutionizing Restoration: Laser Removal",
  "pageMainContent": "Laser removal is faster and significantly cleaner than sanding.",
  "pagePrimaryAction": "View Services"
}
```

---

## 4. 🔧 Component Installation

**Why I clicked here:** While I'm getting work done, I've been thinking about upgrading my headlights to LEDs and maybe adding a cold air intake. Figured I'd check if they do that kind of stuff too.

**What I found:** *"Enhancing Performance and Style: Component Installation"* — they talk about **expert professional fitment and mechanical expertise.** So they're not just detail guys, they actually do performance and style upgrades too. That's a one-stop-shop situation which I like because I don't want to drive to three different places. **"View Services"** button to see the full list.

**Response from API:**
```json
{
  "pageTitle": "Enhancing Performance and Style: Component Installation",
  "pageMainContent": "Expert professional fitment and mechanical expertise.",
  "pagePrimaryAction": "View Services"
}
```

---

## 5. 📸 The Gallery — Show Me the Proof

**Why I clicked here:** I don't care what anyone *says* they can do. Show me. I always check the gallery or reviews before booking anything.

**What I found:** *"Tangible Proof: The Gallery"* — they've got **real examples of their work on different vehicle types.** That's exactly what I wanted to see. Before-and-after photos on actual cars. If the gallery looks good, I'm ready to book. **"View Services"** button presumably leads to more project details.

**Response from API:**
```json
{
  "pageTitle": "Tangible Proof: The Gallery",
  "pageMainContent": "Real examples of our work on different vehicle types.",
  "pagePrimaryAction": "View Services"
}
```

---

## 6. 📅 Booking — Alright, I'm In

**Why I clicked here:** The gallery looked good, the services are exactly what I need, and they do everything under one roof. Time to schedule.

**What I found:** *"Seamless Scheduling"* — they've got an **interactive calendar and a shop location map.** No calling, no back-and-forth texting. I can just pick a day that works for me, see where the shop is, and hit **"Confirm Appointment."** That's how it should be in 2026.

**Response from API:**
```json
{
  "pageTitle": "Seamless Scheduling",
  "pageMainContent": "Interactive calendar and shop location map provided.",
  "pagePrimaryAction": "Confirm Appointment"
}
```

---

## Summary — My Takeaway as a Customer

| What I Liked | What I'd Want More Of |
|---|---|
| Clean, professional feel from the homepage | More detail on pricing tiers for detailing |
| Laser removal is a unique differentiator — never seen that elsewhere | Specifics on what components they install (brands, parts list) |
| They do everything: cleaning, restoration, upgrades, booking | Customer testimonials or reviews alongside the gallery |
| Online booking with a calendar — no phone calls needed | Estimated turnaround times for each service |
| Gallery with real work on real cars | A FAQ section for first-timers like me |

**Bottom line:** I came in just trying to get my paint fixed and I'm leaving wanting to book laser removal, paint correction, ceramic coating, AND LED headlights. These guys clearly know what they're doing and the website made it easy to go from "just browsing" to "take my money."

---

## Technical Details

- **API Endpoint:** `https://lab.leapter.com/runtime/api/v1/e22c15ef-8ba0-486d-b35f-78b5dd17853e/cb8ca11c-6d04-4ad2-adf3-54f9e4540ee6/mcp`
- **Auth:** `X-API-Key` header
- **Protocol:** MCP (Model Context Protocol) via JSON-RPC 2.0
- **Tool Name:** `automotive_enhancement_services`
- **Variable:** `page` (string, required) — one of: `home`, `laser_removal`, `detailing`, `installation`, `gallery`, `booking`
- **All 6 pages tested successfully ✅**
