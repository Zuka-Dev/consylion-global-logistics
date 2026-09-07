# CLAUDE.md - Consylion Global Logistics App Development Guidelines

## Project Overview
Consylion Global Logistics App (Canada–Nigeria Freight Corridor & Global Logistics Platform). 
This repository contains both the **Customer/Client Web App (`/app`)** and the **Backend API**.

---

## CRITICAL BOUNDARIES & SCOPE
1. **App-Only Focus:** All work must be restricted exclusively to the authenticated/client application (`frontend/src/pages/app` directory, app components, dashboard pages) and the backend API(`/consylion-logistics-api`)
2. **DO NOT TOUCH THE WEBSITE:** Under no circumstances should you modify, refactor, or touch the public-facing marketing website components or landing pages outside of the app scope.
3. **Exploration First:** Before writing or modifying any code, thoroughly inspect the existing directory structure in both `frontend/src/pages/app` and the backend/API `/consylion-logistics-api` to understand current patterns, state management, and database models and then modify to fit new requirements.

---

## Core Feature Objective: Shiptime-Style Quick Quote Service
We are building a **Quick Quote & Shipping Calculator** modeled after [Shiptime](https://app.shiptime.com/). 

### Key Requirements for the Quick Quote Feature:
1. **Shipment Parameters Input:**
   * Origin and Destination selectors (focusing on Canadian provinces/cities to Nigerian hubs, and vice versa).
   * Package specifications: Weight (kg/lbs), Dimensions (L x W x H in cm/inches), and piece count (multi-piece shipments).
   * Freight type selection (Air Freight, Ocean Freight, Express, Standard Consolidation).
2. **Instant Rate Engine & Comparison:**
   * Backend calculation of chargeable weight (comparing volumetric/dimensional weight vs. actual scale weight).
   * Multi-tier service comparison view displaying estimated delivery timelines, base freight charges, handling fees, and estimated customs/duties coordination.
3. **Seamless Transition to Booking:**
   * Actionable "Book Now" or "Select Service" button on each quote option that transitions the user directly into the shipment creation and document generation workflow.
4. **Codebase Refactoring & Integration:**
   * Audit existing API endpoints for rate calculations and update/refactor them to support dynamic multi-tier pricing.
   * Ensure frontend app components use clean state management, responsive UI design (Tailwind CSS matching the navy/gold design system), and robust form validation.

---

## Development & Architecture Standards
* **Frontend (`/app`):** React / React Router, Tailwind CSS, Lucide icons, modular component structure. Ensure clean error handling and loading states during rate fetching.
* **Backend / API:** Clean service-layer separation, secure validation of input parameters, and structured JSON responses for shipping quotes.
* **Refactoring Strategy:** Review existing fragmented quote or booking files, consolidate logic into reusable hooks/services where appropriate, and ensure type safety or strict PropTypes where applicable. Also work on new features like Email and whatsapp(if possible) notifications for users. Especially the tracking feature
Break it into milestones I can monitor and watch 