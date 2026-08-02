# Aman Studio — Terracotta Portrait Showcase

A website built for a terracotta portrait artist to display and sell his work online — without the cost and risk of physical exhibitions.

## Why

Physical exhibitions are expensive to organize, and terracotta pieces are fragile and risky to transport. This site gives Aman a permanent, always-available showcase for his work, plus a simple way for customers to place orders.

## Tech Stack

- HTML, CSS, jQuery
- Frontend-only (no backend/database yet — see Roadmap)

## Features

- Earthy, terracotta-themed visual design matching the medium
- CSS-animated potter's wheel centerpiece
- Founder and impact storytelling sections
- Fully responsive layout using `clamp()`-based fluid sizing
- WhatsApp-based ordering flow — customers can trigger a pre-filled message to place an order directly

## Notable Fix

An interactive game element on the site initially only responded to `click` events, breaking on mobile/touch devices. Fixed by extracting a `startGame()` function, adding `touchstart` alongside `click`, and adding a guard clause to prevent misfires before the game starts.

## Roadmap

- [ ] Backend + database for product management (add/update pieces without code changes)
- [ ] Real order storage and status tracking (beyond WhatsApp handoff)
- [ ] Payment integration
