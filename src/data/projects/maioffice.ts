import { image, type CaseStudyItem } from "./types";

const shot = (name: string, width: number, height: number, alt: string) =>
  image(`work/maioffice/${name}.webp`, width, height, alt);

export const maioffice: CaseStudyItem = {
  id: "maioffice",
  title: "MAIOFFICE: Project Management",
  seoTitle: "MAIOFFICE Case Study",
  client: "MAIA Digital Network",
  role: "UX Researcher & Product Designer",
  team: "With Ismail, who focused on the core project management module",
  duration: "3 months (Feb to Apr 2026)",
  status: "In revision, design 80% complete",
  category: "Product Design",
  year: "2026",
  summary:
    "An internal project management tool that replaces the MAIA team's spreadsheets, WhatsApp reminders and Notion docs, with AI features where they reduce actual work.",
  cover: shot("cover", 1440, 1148, "MAIOFFICE workspace overview"),
  theme: { bg: "#1C6659", fg: "#FFFFFF" },
  tags: ["Project Management", "MVP Feature"],
  tools: ["Figma"],
  link: "https://s.id/jhXg0",
  linkLabel: "View on Lovable",
  linkNote: "A sample prototype flow, not the main UI.",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "This is the project I've spent the most time on during UJIKOM - and probably the one that's taught me the most. MAIOFFICE is a real product being built for a real company. No dummy brief, no hypothetical users. The people I interviewed work ten meters from where I'm designing.",
        "The assignment came through our weekly division meeting at MAIA. They needed an internal project management tool to replace a pile of spreadsheets, WhatsApp reminders, and Notion docs that weren't talking to each other. I handled UX research and the AI feature design, alongside Ismail who focused on the core project management module.",
        "It's also the most iterated thing I've ever built. I've lost count of how many times we've gone back to the wireframe. But every revision taught me something about the gap between what users say they need and what the data actually shows.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("workspace", 1600, 1276, "MAIOFFICE home dashboard"),
        shot("ai-manager-2", 1600, 890, "AI assistant with a task open in the side panel"),
      ],
    },
    {
      kind: "facts",
      title: "Project Overview",
      items: [
        { label: "Product type", value: "Real project, internal tool for MAIA Digital Network. Client: Ramiz Azhar (Tech Division Lead)" },
        { label: "Tool", value: "Figma" },
        { label: "Target users", value: "Internal MAIA team - 4 primary personas across Tech, Creative, PR, and Account divisions. ~10–20 active users at launch." },
        { label: "Design focus", value: "Replacing fragmented manual workflows with one cohesive platform. AI-first where it reduces actual work, not just for novelty." },
      ],
    },
    {
      kind: "images",
      layout: "stack",
      images: [shot("ai-manager", 1600, 890, "AI assistant turning meeting notes into tasks")],
    },
    {
      kind: "cards",
      title: "Problem Statement",
      intro: [
        "Before MAIOFFICE, the MAIA team was running their projects across Google Sheets, WhatsApp groups, Google Tasks, and Notion - simultaneously. No single source of truth. Tasks got created in one place, discussed in another, and forgotten in a third.",
        "Through 4 user interviews with internal team members, 5 core pain points came up consistently:",
      ],
      items: [
        { title: "Manual task creation from meeting notes", body: "Someone had to manually extract action items from every MoM and enter them one by one. Slow, inconsistent, and easy to miss things." },
        { title: "Deadlines lived in people's heads", body: "Deadline tracking was person-dependent. Cahyo announced deadlines via WA. Bernadia had missed deadlines because there was no automated reminder." },
        { title: "Files were impossible to find", body: "Briefs, drafts, decks-all scattered across Drive folders with inconsistent naming. Megan said searching was \"a nightmare, especially for older projects.\"" },
        { title: "Tools didn't talk to each other", body: "Context switching between Sheets, WA, Google Tasks, and Notion was constant. No integration meant high cognitive overhead just to track status." },
      ],
    },
    {
      kind: "note",
      title: "Research method",
      body: "4 in-depth user interviews (Ramiz, Megan, Cahyo, Bernadia) + SEQ usability testing across 10 tasks with 3 first-time users. Avg SEQ score: 6.1/7. NPS: 9.7/10. AI task generation scored a perfect 7.0 on both test runs.",
    },
    {
      kind: "personas",
      title: "User Personas",
      items: [
        {
          group: "Tech Division",
          name: "Ramiz",
          role: "Lead Tech - UI/UX & Development",
          pains: ["Writes task lists from MoM manually", "Drafts PRDs and tech briefs from scratch"],
          needs: ["AI task generation from notes", "AI writing assistant for docs"],
        },
        {
          group: "Creative Division",
          name: "Megan",
          role: "Digital Strategist",
          pains: ["File search is unreliable, even with correct keywords", "AI Summary was too prompt-sensitive"],
          needs: ["Smart file search", "Guided (not free-form) AI project summary"],
        },
        {
          group: "PR Division",
          name: "Cahyo",
          role: "PR Executive",
          pains: ["Announces deadlines manually via WA", "Sidebar navigation feels flat and confusing"],
          needs: ["Automated deadline reminders", "Hierarchical, grouped sidebar"],
        },
        {
          group: "Account Division",
          name: "Bernadia",
          role: "Account Executive",
          pains: ["Missed a deadline because there was no reminder system", "Calendar and task management completely separate"],
          needs: ["Google Calendar two-way sync", "Automated H-24hr and H-2hr deadline alerts"],
        },
      ],
    },
    {
      kind: "scores",
      title: "SEQ Testing Results",
      intro: "10 tasks tested with 3 first-time users. Most tasks scored well. One stood out as a genuine usability problem that changed our design approach entirely.",
      items: [
        { label: "AI Task Gen", value: "7.0", note: "Perfect score. Adopted without training." },
        { label: "AI Writing", value: "7.0", note: "Post-clarification. Button discoverability was good." },
        { label: "AI Search", value: "7.0", note: "Intuitive. Needs better result filtering." },
        { label: "AI Summary", value: "4.7", note: "Lowest score. Too prompt-sensitive, redesigned to guided input.", low: true },
      ],
    },
    {
      kind: "note",
      body: "The 4.7 on AI Summary wasn't a UI polish problem, it was a fundamental UX mismatch. Free-form prompting doesn't work when users don't know what to type. We switched the default to a guided form (select Space → Project → status filter) which resolved it without removing advanced mode.",
    },
    {
      kind: "cards",
      title: "Design Objectives",
      numbered: true,
      items: [
        { body: "Give every team member one place to track all tasks. no spreadsheet, no WA, no separate Calendar check required." },
        { body: "Cut time-to-task from 3–5 minutes (manual) to under 1 minute using AI task generation from meeting notes." },
        { body: "Eliminate missed deadlines through automated H-24 and H-2 hour reminders, no one person should have to be the reminder system." },
        { body: "Make files findable. through AI semantic search that understands intent, not just exact filenames." },
        { body: "Reduce deadline miss rate by ≥50% within 60 days of deployment" },
      ],
    },
    {
      kind: "screens",
      title: "Key Dashboard Screens",
      items: [
        { image: shot("workspace", 1600, 1276, "Home dashboard"), title: "Home Dashboard", body: "Project cards with live status badges (On Track / At Risk / Overdue), progress bars, and overdue counters." },
        { image: shot("kanban", 1600, 1276, "Kanban view"), title: "Kanban / List / Timeline Views", body: "Three views, one dataset-switch without losing context. Custom columns, drag-and-drop, dependency arrows." },
        { image: shot("ai-panel", 1600, 2593, "AI assistant panel"), title: "AI Assistant Panel", body: "Task generation from meeting notes, PRD drafting, project summary, and semantic search, all in one chat interface." },
        { image: shot("task-detail", 1440, 1564, "Task detail slide-over"), title: "Task Detail (Slide-over)", body: "480px slide-over panel. Inline editing, subtasks, file attachments, comment threads, and activity log." },
      ],
    },
    {
      kind: "steps",
      title: "AI Features",
      intro: "This was the part I was most responsible for. The goal was AI that reduces actual work, not AI that looks impressive in a demo but gets ignored after day three.",
      items: [
        { marker: "F1", title: "AI Task Generation", body: "Paste meeting notes or a MoM document → AI extracts action items with suggested assignees, priorities, and deadlines. User reviews and approves before anything saves. Scored 7.0/7 in SEQ testing - adopted immediately, no training needed." },
        { marker: "F2", title: "AI Writing Assistant", body: "Available in task description fields and the Docs editor. Ramiz uses it for PRDs, Cahyo for press releases. Draft + edit inline. Version history with rollback. Input a few lines, get a structured document." },
        { marker: "F3", title: "AI Semantic Search", body: "Natural language queries across all tasks, files, comments, and documents. Doesn't rely on exact filename matching - so \"Horizon brief from last month\" actually works. Scored 7.0/7, though we added filter options after Megan's feedback about result volume." },
        { marker: "F4", title: "AI Project Summary (Guided)", body: "This one required the biggest rethink. Initial free-form prompt approach scored 4.7/7 in SEQ. Root cause: users don't know how to phrase summary requests correctly. Solution: guided input form (select Space → Project → status filter) with scope confirmation before generating. Problem solved without removing advanced mode." },
      ],
    },
    {
      kind: "text",
      title: "Design System & Components",
      paragraphs: [
        "MAIOFFICE uses Shadcn UI as its base design system - a decision made by the MAIA tech team for development consistency. Our job as designers was to work within that system and extend it where needed.",
      ],
    },
    {
      kind: "images",
      layout: "pair",
      images: [
        shot("shadcn", 1440, 1024, "Shadcn components used in MAIOFFICE"),
        shot("components", 1600, 1000, "Design tokens in Figma"),
      ],
    },
    {
      kind: "steps",
      title: "Design Process & Learnings",
      items: [
        { marker: "1", title: "Discovery - 4 user interviews + workflow mapping", body: "Interviewed all 4 key personas. Mapped their actual workflow from when a client brief arrives to when it becomes tasks on someone's list. Identified where things fell through the cracks - almost always at handoff points." },
        { marker: "2", title: "Competitive research - ClickUp as primary reference", body: "Studied ClickUp's AI features in depth - especially how they handle task generation and smart search. Adapted the patterns to MAIA's workflow rather than copying them directly. ClickUp is powerful but also overwhelming; we made different tradeoffs." },
        { marker: "3", title: "Wireframing - many rounds, intentionally", body: "Wireframes went through more rounds than I can count. Each revision after client presentation revealed something new about how MAIA's team actually thinks about their work. The hierarchy (Workspace → Space → Project → Task) went through three different structures before landing on what made sense." },
        { marker: "4", title: "SEQ testing - validated fast, found one real problem", body: "10 tasks, 3 first-time users. Average 6.1/7 which is solid. The 4.7 on AI Summary was the one that mattered - it changed the whole interaction model for that feature. Guided input replaced free-form prompt as the default." },
        { marker: "5", title: "High-fidelity + iteration - currently in revision", body: "Design is 80% complete and in active revision based on MAIA feedback. Some flows have been rebuilt multiple times. It's frustrating in the moment but the product is significantly better for it." },
      ],
    },
    {
      kind: "cards",
      items: [
        { title: "What users say vs. what they do", body: "In interviews, users described their workflows as more structured than they actually are. Observing how they work (not just asking) would've surfaced different insights." },
        { title: "SEQ scores tell you where, not why", body: "The 4.7 on AI Summary told me something was wrong. Understanding why required watching someone use it. The score is a signal, not an explanation." },
        { title: "Iteration isn't failure", body: "The number of times we've rebuilt the wireframe would've felt like failure six months ago. Now it's just how design works on a real product with real stakeholders." },
        { title: "AI features need careful UX scaffolding", body: "An AI feature that scores 4.7 instead of 7.0 isn't broken - it's just asking too much of the user. The fix is usually more structure, not better AI." },
      ],
    },
  ],
};
