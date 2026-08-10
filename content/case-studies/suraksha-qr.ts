import { TODO } from "@/lib/todo";
import type { CaseStudy } from "@/types/content";

/**
 * Suraksha QR — UX case study.
 * Copy matches the supplied document verbatim (minus markdown emphasis).
 */
export const surakshaQrCaseStudy: CaseStudy = {
  summary:
    "Mobile app bringing emergency medical services, health insurance, and telemedicine into one place — designed especially for people who aren't comfortable with technology, including elderly users.",
  movements: [
    {
      id: "context",
      index: "01",
      label: "Context",
      title: "The short version",
      blocks: [
        {
          type: "paragraph",
          text: "Suraksha QR is a mobile app that brings emergency medical services, health insurance, and telemedicine into one place — built especially for people who aren't comfortable with technology, including elderly users. I worked as the UI/UX Designer, owning research, wireframes, user flows, affinity mapping, competitor analysis, and high-fidelity design.",
        },
        {
          type: "callout",
          title: "The result",
          body: "500+ downloads since launch, 1,200+ monthly QR scans processed, a 20% increase in QR activation completion, and a 4.8★ user satisfaction rating.",
        },
        {
          type: "image",
          image: TODO("Cover / hero — Suraksha QR overview"),
          caption: "Product overview — replace with homepage or QR activation screen.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Project snapshot",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Type: Mobile application",
            "Duration: 1 month",
            "My role: UI/UX Designer",
            "My responsibilities: User research, wireframes, user flow, affinity mapping, competitor analysis, usability testing, high-fidelity design",
          ],
        },
      ],
    },
    {
      id: "problem",
      index: "02",
      label: "Problem",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "Healthcare access was scattered across too many disconnected steps. People — especially those who weren't tech-savvy — struggled to find emergency help quickly, book appointments, and manage insurance policies, all while navigating confusing health information.",
        },
        {
          type: "paragraph",
          text: "The people this hit hardest needed things to be simple: fast, reliable access to emergency services, an easy way to book and manage appointments, and insurance that didn't feel like a separate, painful process.",
        },
        {
          type: "image",
          image: TODO("Problem — fragmented healthcare access"),
          caption: "Before: emergency, appointments, and insurance spread across disconnected steps.",
          width: "wide",
        },
      ],
    },
    {
      id: "process",
      index: "03",
      label: "Research",
      title: "Research",
      blocks: [
        {
          type: "paragraph",
          text: "Research combined direct client meetings with a competitive analysis of Practo Pro and Practo Consult Doctor Online, plus quantitative data on user preferences and pain points gathered with the client.",
        },
        {
          type: "heading",
          text: "Four insights shaped the design",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Users need fast, reliable access to emergency services — no digging through menus in a crisis",
            "Booking and appointment management needs to be simple for both patients and doctors",
            "Insurance integration — viewing policies, filing claims — needed to live inside the same app, not a separate process",
            "The interface had to work for non-tech-savvy users by default, not as an afterthought",
          ],
        },
        {
          type: "paragraph",
          text: "Studying competitors sharpened the direction further: gaps in insurance integration and emergency response became Suraksha QR's clearest differentiators.",
        },
        {
          type: "image",
          image: TODO("Research — competitor analysis / affinity mapping"),
          caption: "Practo gaps in insurance and emergency response informed differentiation.",
          width: "wide",
        },
      ],
    },
    {
      id: "system",
      index: "04",
      label: "System",
      title: "Flows, features & testing",
      blocks: [
        {
          type: "heading",
          text: "Mapping how people actually use the app",
          level: 3,
        },
        {
          type: "paragraph",
          text: "I mapped three complete journeys, covering every screen and decision point:",
        },
        {
          type: "list",
          items: [
            "Before buying a QR code — users log in, land on a central homepage, and explore services",
            "After buying a QR code — unlocks teleconsultation, profile management, and subscription features",
            "The doctor's flow — profile creation and verification, then managing appointments and patient interactions",
          ],
        },
        {
          type: "paragraph",
          text: "Keeping these as distinct, mapped journeys made sure each user type — patient or doctor — had a flow suited to what they actually needed to do, rather than one generic path forced on everyone.",
        },
        {
          type: "heading",
          text: "Key features",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Appointment Scheduling — browse specialists, pick a slot, get confirmation in seconds, designed to work for tech-savvy and non-tech-savvy users alike",
            "Emergency Medical Services — one-tap access to emergency response, ambulance dispatch, real-time GPS tracking, and instant alerts to family",
            "Video Consultations — secure, high-quality video calls, bringing care home without a clinic visit",
            "Health Insurance Integration — view active policies, file claims with document uploads, and track claim status in real time, all in one place",
            "Secure Messaging — encrypted communication with providers to share reports and ask follow-up questions",
            "Personalized Dashboard — a smart home screen surfacing upcoming appointments, insurance alerts, health reminders, and emergency contacts, tailored per user",
          ],
        },
        {
          type: "heading",
          text: "Usability testing",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Real users were asked to complete core tasks: find specific features, complete a full journey including purchasing a QR code, access telemedicine, and give feedback on how intuitive the whole thing felt.",
        },
        {
          type: "heading",
          text: "The main issue that surfaced",
          level: 3,
        },
        {
          type: "quote",
          text: "Where do I find the QR code purchase option?",
          attribution: "Usability test participant",
          source: "Usability testing",
        },
        {
          type: "paragraph",
          text: "The buy action was buried inside a \"Services\" row, unclear and easy to miss, since buying the QR code is the single most important action in the whole app.",
        },
        {
          type: "callout",
          title: "The fix",
          body: "A prominent, sticky \"Buy QR\" button, made instantly visible instead of hidden among other options. This single fix contributed directly to the 20% increase in QR activation completion after launch.",
        },
        {
          type: "heading",
          text: "Refinement process",
          level: 3,
        },
        {
          type: "paragraph",
          text: "After client feedback, the design went through a focused refinement pass:",
        },
        {
          type: "list",
          items: [
            "Navigation streamlined for a more intuitive journey",
            "Visual design adjusted to align with brand identity",
            "Feature enhancements — improved search and more detailed user profiles",
            "Accessibility improved throughout the interface",
            "Content rewritten in places for clarity",
          ],
        },
        {
          type: "paragraph",
          text: "The process followed four steps: collect client feedback → apply design iterations → run a usability testing round → final handoff of high-fidelity screens and prototype.",
        },
        {
          type: "image",
          image: TODO("System — user flows / Buy QR fix"),
          caption: "Sticky Buy QR button and mapped patient/doctor journeys.",
          width: "wide",
        },
      ],
    },
    {
      id: "outcome",
      index: "05",
      label: "Outcome",
      title: "Impact & learnings",
      blocks: [
        {
          type: "paragraph",
          text: "Since launching on September 3, 2024:",
        },
        {
          type: "heading",
          text: "Impact",
          level: 3,
        },
        {
          type: "metrics",
          items: [
            { label: "Downloads", value: "500+", note: "Google Play Store" },
            { label: "Monthly QR scans", value: "1,200+" },
            { label: "QR activation completion", value: "+20%", note: "increase after launch" },
            { label: "User satisfaction", value: "4.8★" },
          ],
        },
        {
          type: "heading",
          text: "What I learned",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Simplicity isn't optional for non-tech-savvy users. A meaningful share of the target users were elderly or had limited digital literacy — every core action (booking, insurance, emergency) needed to work in 2–3 taps, with clear visual cues and zero jargon.",
            "Frequent client reviews prevent expensive late-stage rework. Catching misalignments early, at the wireframe and flow stage, protected the tight overall timeline.",
            "Competitor analysis sharpens direction, not just awareness. Studying Practo's gaps in insurance and emergency response gave the project its clearest points of difference.",
            "Usability testing finds what wireframes hide. Flows that looked obvious on paper caused real confusion in the working prototype — especially around insurance and telemedicine — and testing was the only way to catch it before launch.",
          ],
        },
        {
          type: "paragraph",
          text: "Prepared as a portfolio case study — happy to walk through specific flows, the QR-purchase fix, or research findings in more depth during an interview.",
        },
      ],
    },
  ],
};
