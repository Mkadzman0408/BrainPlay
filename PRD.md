# Product Requirement Document (PRD)
## Project: BrainPlay Minigames (Educational Gaming Platform for Kids 5-15)

> [!NOTE]
> **BrainPlay Minigames** is a premium, web-based educational and cognitive training hub designed to foster brain development, logical reasoning, and fundamental skill-building for children aged 5 to 15, with a primary focus on the developmental sweet-spot of **5 to 12 years old**.

---

## 1. Executive Summary & Vision

Modern educational screens are often overly passive or over-stimulating without real educational substance. **BrainPlay** aims to bridge the gap by offering bite-sized, high-retention, high-fidelity browser minigames and interactive e-books written by kids. Each game is backed by cognitive and developmental psychology principles, and each book is selected to promote creative confidence. The platform is wrapped in a vibrant, safe, gamified interface that kids *want* to interact with.

### Product Goals:
*   **For Kids**: Fun, highly interactive, rewarding, and visually stimulating games and books that feel like play rather than work.
*   **For Parents/Educators**: An insightful dashboard showcasing cognitive growth, focus areas, library purchase approvals, and age-appropriate content recommendations, built on absolute safety (COPPA/GDPR compliance).
*   **For the Platform**: A lightweight, lightning-fast web experience optimized for mobile, tablet, and desktop, using HTML5/JS to ensure zero barriers to entry (no downloads required).

---

## 2. Core Platform Architecture & Flow

To keep kids engaged, the site's interface features a top gameplay promo video banner and a 3-tab navigation system. Below is the updated conceptual flow of the platform:

```mermaid
graph TD
    Start[User Visits BrainPlay] --> HeroVideo[Hero Promo Video Autoplays Muted]
    HeroVideo --> Home{Home Dashboard}
    
    Home --> Navigation[3-Tab Navigation Selector]
    
    Navigation --> Tab1[Tab 1: Games by Genre]
    Navigation --> Tab2[Tab 2: Age-Wise Categories]
    Navigation --> Tab3[Tab 3: e-Books by Kid Authors]
    
    Tab1 --> G1[Logic & Puzzles]
    Tab1 --> G2[Math & Numbers]
    Tab1 --> G3[Words & Language]
    
    Tab2 --> A1[Early Learners: Ages 5-7]
    Tab2 --> A2[Explorers: Ages 8-10]
    
    Tab3 --> E1[Interactive Storybooks written by kids 5-15]
    
    G1 & G2 & G3 & A1 & A2 --> GameLaunch[Game Play Arena]
    E1 --> ParentGate{Parent Secure Math Gate}
    ParentGate -- Math Verified --> BookReader[Interactive Multi-page Reader]
    ParentGate -- Incorrect --> LockedState[Stay Locked]
    
    GameLaunch --> RewardSys[XP Earned + Badges Unlocked]
    RewardSys --> ProgressStore[(User Brain Profile)]
    ProgressStore --> ParentDashboard[Parent Insights & Subscription Status]
```

---

## 3. Tab 1: Games by Genre

Structuring games by genre allows kids and educators to target specific subject matters or cognitive faculties.

### Genre Matrix & Developmental Goals

| Genre | Core Cognitive Skill Target | Learning Outcomes | Sample Game Concept |
| :--- | :--- | :--- | :--- |
| **1. Logic & Problem Solving** | Fluid Intelligence, Executive Function, Sequential Planning | Algorithmic thinking, spatial reasoning, cause-and-effect understanding. | **"Code-A-Bot"**: A grid-based puzzle where kids drag programming blocks (Up, Down, Repeat) to guide a lost robot to its fuel cells. |
| **2. Math & Analytics** | Numerical Fluency, Mental Arithmetic, Estimation | Rapid calculations, geometry intuition, fraction visualization. | **"Fraction Baker"**: Slicing cakes and pizzas to match orders from quirky digital customers, visually teaching fractional math. |
| **3. Memory & Focus** | Working Memory, Visual-Spatial Attention, Pattern Matching | Improved concentration, short-term recall capacity, pattern discrimination. | **"Sound Sequence"**: An audio-visual rhythm-matching game (Simon-Says-style) with increasing tempo and complex multi-sensory keys. |
| **4. Words & Language** | Vocabulary, Reading Comprehension, Spelling, Grammar | Phonetic building blocks, sentence syntax, word-association speeds. | **"Sky Spell"**: A fast-paced skydiving game where kids collect falling letters in the correct order to spell vocabulary words. |
| **5. Creative & Coordination** | Fine Motor Skills, Creative Geometry, Physics | Hand-eye coordination, reaction times, architectural physics basics. | **"Bridge Builder"**: Designing structural bridges using simple geometry and physics materials, testing them against custom vehicle loads. |

---

## 4. Tab 2: Age-Wise Categorization

A child's developmental milestones shift dramatically between ages 5 and 15. The **Age-Wise** view dynamically adapts the UI and vocabulary to fit these developmental segments.

### Development Matrix by Age Group

#### 👦 Early Learners (Ages 5–7): Foundation & Playful Discovery
*   **Cognitive Milestone**: Concrete operational thinking begins. Learns through physical interactions and immediate visual associations.
*   **UI/UX Requirements**:
    *   Big, tap-friendly buttons (minimum 64x64px touch target).
    *   No heavy text instructions; reliance on audio voiceovers, animated arrows, and intuitive visual cues.
*   **Gameplay Mockup**:
    ![Counting Safari Mockup](./assets/counting_safari_mockup.png)
*   **Featured Game Specs**:
    *   *Counting Safari*: Count visual animals moving across the screen, click the corresponding friendly number bubble.

#### 🧑‍🚀 Explorers (Ages 8–10): Logical Building Blocks
*   **Cognitive Milestone**: Developing deductive logic, multi-step problem solving, and basic arithmetic literacy.
*   **Gameplay Mockup**:
    ![Code-A-Bot Mockup](./assets/code_a_bot_mockup.png)
*   **Featured Game Specs**:
    *   *Word Quest*: Solve anagrams to open locked dungeon doors.

#### 🕵️‍♂️ Tacticians (Ages 11–12): Strategic Mastery
*   **Cognitive Milestone**: Abstract thought begins, multi-layered planning, systemic thinking, competitive self-evaluation.
*   **Featured Game Specs**:
    *   *Circuit Builder*: Place logic gates (AND, OR, NOT) to power a microchip grid.

#### 🎓 Teens & Alumni (Ages 13–15): Advanced Challenges
*   **Cognitive Milestone**: Complex logic, critical analysis, real-world simulations, spatial-rotation mapping.
*   **Featured Game Specs**:
    *   *Quantum Logic*: A quantum-mechanics-themed spatial puzzle utilizing refraction, lasers, and mirror angles.

---

## 5. Tab 3: e-Books by Famous Kid Authors (Ages 5-15)

> [!NOTE]
> To spark creative confidence, this tab offers a library of interactive illustrated e-books written and created entirely by talented **famous kid authors aged 5 to 15 years old**.

### e-Book Showcase Matrix

| Book Title | Author & Age | Age Range | Synopsis & Educational Focus |
| :--- | :--- | :--- | :--- |
| **Adventure of the Lost Dragon** | Lily, Age 9 | Ages 5-7 | Pippin the baby dragon loses his fire, but finds friendship and counting adventures. *Focuses on early arithmetic counting and visual association.* |
| **The Dream Spaceship Builder** | Tommy, Age 7 | Ages 5-7 | A cardboard box spaceship takes off into space. *Focuses on spelling vocabulary and shapes.* |
| **The Secret Under My Microscope** | Nikhil, Age 12 | Ages 11-12 | Explore the magical microscopic world of tiny organisms. *Focuses on introductory biology and cellular science.* |
| **Clash of the Clockwork Cogs** | Chloe, Age 14 | Ages 13-15 | Solve gear ratios in a steampunk city. *Focuses on algebraic logic and ratios.* |

### Interactive e-Book Reader & Purchase Flows:
1.  **Free Teaser View**: Unsubscribed users can view the book details and read a blurred teaser preview.
2.  **Purchase / Subscription Trigger**: Parents can choose to **Unlock Book ($2.99)** one-time purchase or **Subscribe to All Books ($4.99/mo)** for full library access.
3.  **Parent COPPA Safety Gate**:
    *   Clicking purchase pulls up a secure Parent Gate verifying a parent is present.
    *   Generates a randomized math equation (e.g., `8 x 7 = ??`).
    *   Only correct entries unlock the interactive reader and payment portals.
4.  **Multi-page Page Turner**: Unlocked books load a custom illustrations reader viewport with easy arrow page-turning controls.

---

## 6. Top Hero Gameplay Video Banner

To maximize user retention and showcase gameplay quality immediately:
*   **Autoplay Promo Video**: Placed prominently at the top of the landing page, loading a 30-second loop showcasing active minigames and interactive book pages.
*   **Browser Autoplay Standards Compliance**: The video load sequence initializes **muted** to satisfy all modern browser security blocks, preventing playback errors.
*   **Parent/Kid Audio Toggle**: A prominent overlay button allows users to manually unmute the energetic, child-friendly audio theme or mute it back at any time.

---

## 7. Safety & Compliance (COPPA & GDPR-K)

*   **Secure Checkout Gates**: Purchases are strictly locked behind algorithmic parent puzzles, ensuring child-accidental checkouts are blocked.
*   **Safe Data Practices**: No tracking cookies, no personal identity collection of children, and no social media logins. Profile accounts use child-friendly, auto-generated fun usernames.

---

## 8. Premium Web Design System (UI/UX Concepts)

### HSL Color Tokens:
*   **Primary (Energy Purple)**: `hsl(262, 83%, 58%)` - Actions and major milestones.
*   **Secondary (Bright Mint)**: `hsl(150, 80%, 45%)` - Math Accents, correct answers, active indicators.
*   **Tertiary (Sunshine Orange)**: `hsl(28, 100%, 53%)` - Ebook tags, purchase offers, author badges.
*   **Background (Cosmic Deep)**: `hsl(222, 47%, 11%)` - Deep, eye-friendly navy preventing eye strain.
