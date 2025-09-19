🎧 Spotify-Style Conversion Optimization Demo

This project is a front-end demo of a music streaming platform (inspired by Spotify) with a built-in A/B testing framework to simulate conversion rate optimization (CRO).

I built this to showcase my ability to:

Code responsive front-end applications with HTML, CSS, and JavaScript

Implement A/B experiments without relying on third-party tools

Track views, conversions, and conversion rates per variant

Provide a debug dashboard to mimic real experimentation tools like Optimizely, Google Optimize, or Adobe Target

🚀 Features
🔹 Spotify-style UI

Sidebar navigation, hero section, playlists grid, and a sticky player bar

Modern Flexbox & Grid layout

Styled with CSS variables for easy theming

Responsive design (collapsible sidebar on mobile)

🔹 A/B Testing Engine (built from scratch)

Visitors are randomly assigned to Variant A or Variant B

Variant A: Standard green “Get Premium” button

Variant B: Gradient “Try Premium — 1 month free” CTA

Variant selection persists via localStorage to simulate user assignment consistency

🔹 Conversion Tracking

Every CTA click and sign-up submission records a conversion event

Views and conversions are tracked per variant

Conversion rate (CR) is automatically calculated

🔹 Debug Dashboard (Experiment Panel)

Displays: Variant, Views, Conversions, CR% (per variant)

Includes control buttons to:

Force Variant A

Force Variant B

Reset Experiment

Mimics real CRO tools used by growth teams

🧩 Tech Stack

HTML5 → Semantic layout for accessibility

CSS3 → Custom properties, Flexbox, Grid, responsive breakpoints

Vanilla JavaScript (ES6+) → State management, DOM manipulation, A/B test engine

localStorage → Simulated persistence for experiment assignment and metrics

🔍 Experiment Flow

Variant Assignment

On first load, user is randomly assigned to A or B

Assignment saved in localStorage

Variant Rendering

CTA is dynamically updated based on assigned variant

View Recording

Every page visit increments the view counter for that variant

Conversion Recording

CTA clicks and sign-ups increment the conversion counter for that variant

Results Display

Dashboard updates with views, conversions, CR% side by side

📊 Why This Project Matters for CRO

This demo goes beyond just a UI clone. It shows:

Experimentation mindset → I didn’t just build a page; I built a testable funnel

Practical CRO knowledge → Simulates what a Conversion Specialist does daily: build, deploy, and analyze experiments

Hands-on coding ability → Experiment logic written without libraries or frameworks to prove core JS skills

Industry relevance → Mirrors the subscription funnel of real platforms (Spotify, Netflix, etc.)

▶️ Demo

Load the app → Assigned a variant automatically

Click the CTA → Conversion recorded

Check the Experiment Panel (top right) for metrics

Try Force A / Force B / Reset to simulate different traffic scenarios

📌 Next Steps / Improvements

Add traffic simulator to auto-generate visits and conversions (demo CRO reporting at scale)

Integrate with a real analytics tool (Google Analytics or Segment)

Extend experiments to other funnel steps (pricing page, upsell modals, churn prevention flows)

🧑‍💻 Author

Built by me (Samson Ayinde) to demonstrate:

Front-end engineering (HTML, CSS, JS)

Conversion rate optimization skills

A/B testing knowledge

Growth-oriented product thinking
