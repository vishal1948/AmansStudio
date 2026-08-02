# Case Study: Aman Studio — Terracotta Portrait Showcase

**A website built to solve a friend's real business problem: how do you display fragile art without physical exhibitions?**

---

## The Problem

Aman is a terracotta portrait artist and a good friend of mine. His work is delicate by nature — hand-shaped clay portraits that are easy to damage in transit. Traditionally, artists like him rely on physical exhibitions to reach buyers. But exhibitions are expensive to organize, and every time his pieces traveled to one, there was real risk of damage.

He asked me directly: what could he do to display his products without relying on costly, risky physical exhibitions?

## The Idea

A website made sense immediately — no shipping fragile pieces just to show them off, no exhibition fees, and a permanent, always-open display instead of a one-time event. Beyond just showcasing his work, I wanted the site to let people actually place orders, so it wasn't just a gallery — it was a sales channel.

## What I Built

**Scope:** Frontend-only static site (HTML, CSS, jQuery), with a clear path to add backend order handling later.

**Design direction:** An earthy, terracotta-toned palette to match the medium itself, rather than a generic portfolio template. Key elements:

- A CSS-animated potter's wheel as a visual centerpiece — tying the site's motion design directly back to Aman's craft
- Founder and impact sections to give the site a personal, story-driven feel rather than a plain product catalog
- A responsive layout using fluid, `clamp()`-based sizing so it holds up across phone, tablet, and desktop without separate breakpoints for every element

**Ordering flow:** Since there was no backend yet, orders are handled through a WhatsApp-based flow — a customer browsing a product can trigger a pre-filled WhatsApp message to Aman directly, which is realistic for how his customers already prefer to communicate, and meant zero backend infrastructure was needed to start taking real orders on day one.

## A Mobile Bug Along the Way

While testing on mobile, I ran into an interactive game element (a Simon-Game-style feature) that worked on desktop but failed on touch devices. The root cause was that the game logic was wired to `click` events only. Fixed by:

- Extracting the game start logic into its own `startGame()` function
- Adding both `click` and `touchstart` handlers
- Adding a guard clause so a stray tap on `.btn` before the game starts doesn't trigger unintended behavior

Small fix, but a good reminder that "works on desktop" and "works on mobile" are two different testing passes.

## Current State vs. Future Plans

The site today is intentionally frontend-only — it solves the immediate problem (get Aman's work visible and orderable) without overengineering a backend he didn't need yet. But it's built with room to grow:

- A proper backend + database for product management (so Aman can add/update pieces without me editing code each time)
- Real order storage and status tracking, moving beyond WhatsApp-only handoff
- Possibly payment integration down the line

## Reflection

This one stands out because it started from someone else's real, physical-world problem rather than a coding exercise. Aman couldn't ship his art to every exhibition, so the fix wasn't "build a website" in the abstract — it was "remove the constraint that was actually stopping him from reaching customers." The WhatsApp ordering flow, in particular, was a deliberate choice to match how his customers already operate rather than forcing a new checkout habit on them before it was needed.
