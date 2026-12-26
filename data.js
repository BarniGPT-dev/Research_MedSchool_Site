// Site data — the AI/bot updates statuses, member tasks, and lastUpdated as work progresses.
// Status values: "done" | "active" | "todo" | "blocked"
window.SITE_DATA = {
  title: "C2 Final-Year Research Roadmap",
  subtitle: "Hayat Medical College × Zewditu Memorial Hospital — 6-member group, GP qualification year",
  lastUpdated: "2026-12-25",
  links: [
    { label: "💬 Telegram group", url: "https://t.me/+WIQZVauV-29jMzk8" },
    { label: "🤖 Research bot", url: "https://t.me/Barni92_bot" },
    { label: "📂 Project repo (members)", url: "https://github.com/BarniGPT-dev/Research_MedSchool" }
  ],
  now: "<b>Phase 0 — Topic selection.</b> Each member brings 2 topic ideas (problem → question → where the data lives). Then: one 90-minute sitting → kill criteria → weighted scoring → verify the top 3 at the hospital → submit 3 ranked titles. <br><br><b>Do not wait for the bot or any tool — the sitting happens this week regardless.</b>",
  members: [
    { firstName: "Bernabas", handle: "@Barni92",      seat: "—", current: "Bring 2 topics + claim a seat", status: "todo" },
    { firstName: "Amanuel",  handle: "@AmeeLemu",     seat: "—", current: "Bring 2 topics + claim a seat", status: "todo" },
    { firstName: "Betaniya", handle: "@betaniya",     seat: "—", current: "Bring 2 topics + claim a seat", status: "todo" },
    { firstName: "Samual",   handle: "@Samio6",       seat: "—", current: "Bring 2 topics + claim a seat", status: "todo" },
    { firstName: "Ruth",     handle: "@Rmnjwab",      seat: "—", current: "Bring 2 topics + claim a seat", status: "todo" },
    { firstName: "Eden",     handle: "@sunny_candle", seat: "—", current: "Bring 2 topics + claim a seat", status: "todo" }
  ],
  months: [
    { m: "Dec", hot: false }, { m: "Jan", hot: false }, { m: "Feb", hot: true, note: "proposal crunch" },
    { m: "Mar", hot: true, note: "proposal crunch" }, { m: "Apr", hot: true, note: "collection" },
    { m: "May", hot: true, note: "report crunch" }, { m: "Jun", hot: true, note: "qual lockdown" },
    { m: "Jul", hot: true, note: "qual exam" }, { m: "Aug", hot: false, note: "defense" }
  ],
  phases: [
    {
      n: 0, name: "Topic selection", status: "active",
      window: "Dec 25, 2026 – Jan 10, 2027",
      official: "Proposed titles due Dec 25, 2026",
      internal: "Top 3 verified titles submitted ASAP",
      tasks: [
        "Each member brings 2 screened topic ideas (12 total) + 12 suggested topics = pool of 24",
        "Group sitting: kill criteria → weighted scoring (max 60) → top 5 get verification owners",
        "Verify top 3 at Zewditu within 2 days: open 5 charts, get real case volume, quick literature scan",
        "Submit 3 ranked titles in plain format"
      ],
      academic: "Module 0 — Research questions & study designs (academy/module-00-topic-selection.md)",
      output: "1 chosen topic + 2 ranked backups",
      tags: ["sitting", "scoring", "verification"]
    },
    {
      n: 1, name: "Orientation + literature foundation", status: "todo",
      window: "January 2027",
      official: "Orientation Jan 25, 2027 (date to confirm with RCO)",
      internal: "Literature matrix started by Jan 31",
      tasks: [
        "Get the department's official proposal format/guideline",
        "Ask RCO 4 things: proposal format · Python-vs-SPSS acceptance · earliest data-collection window · are medical-education topics acceptable",
        "Set up Zotero group library; literature search; matrix of 30–40 papers",
        "Draft the background section; refine objectives"
      ],
      academic: "Module 1 — Finding & reading papers; the literature matrix; referencing",
      output: "Literature matrix + draft background",
      tags: ["orientation", "Zotero", "literature"]
    },
    {
      n: 2, name: "Proposal build", status: "todo",
      window: "Feb 1 – Mar 31, 2027",
      official: "Proposal draft 1 due Mar 31, 2027",
      internal: "Complete internal draft by Mar 17 (14-day buffer)",
      tasks: [
        "Write full proposal: background, objectives, methods, variables, sample size, work plan, budget",
        "Advisor feedback cycle (protect the buffer — submit early)",
        "Parallel: draft KoboToolbox form, data dictionary, analysis notebook on dummy data",
        "Parallel: pre-write report introduction + methods chapters"
      ],
      academic: "Module 2 — Anatomy of a proposal; variables & operational definitions; sample size",
      output: "Submitted draft proposal + working data tools",
      tags: ["proposal", "crunch zone 1"]
    },
    {
      n: 3, name: "Approval + pre-field readiness", status: "todo",
      window: "Apr 1 – Apr 13, 2027",
      official: "Draft 2 (approval) Apr 10 · Final proposal to Department Apr 13",
      internal: "Ethics submitted as early as allowed; tools frozen by Apr 13",
      tasks: [
        "Final proposal revisions; ethics/IRB submission (earlier if the department allows)",
        "Pilot the Kobo form on 5–10 records/volunteers",
        "Freeze the analysis notebook (tested on dummy data); format empty results tables/figures",
        "Final collection plan: who, where, which days"
      ],
      academic: "Module 3 — Ethics, consent, and pilot testing",
      output: "Approved proposal + ethics in motion + tested collection tool",
      tags: ["ethics", "pilot"]
    },
    {
      n: 4, name: "Data collection", status: "todo",
      window: "Apr 14 – Apr 30, 2027 (HARD STOP Apr 30)",
      official: "Dates to be communicated by department — our plan: ≤ 2.5 weeks",
      internal: "Clean, locked dataset by Apr 30 (protects qual study)",
      tasks: [
        "Collect per protocol (record review or survey)",
        "Daily quality checks; weekly group sync",
        "De-identified export to department-approved secure storage only",
        "No patient identifiers in GitHub, Colab, or Telegram — ever"
      ],
      academic: "Module 4 — Data management and quality control",
      output: "Clean, locked dataset",
      tags: ["collection", "crunch zone 2"]
    },
    {
      n: 5, name: "Analysis + report", status: "todo",
      window: "May 1 – Jun 4, 2027",
      official: "Report draft 1: May 22 · Draft 2: May 28 · Draft 3 (approval): Jun 2 · Approved report: Jun 4",
      internal: "Report essentially complete by May 20; Jun 1–4 light rotated revisions only",
      tasks: [
        "Run the pre-built analysis pipeline on the real dataset",
        "Fill the pre-formatted results tables/figures",
        "Write results + discussion; assemble pre-written intro/methods",
        "Advisor ping-pong on drafts — rotated so qual study is protected"
      ],
      academic: "Module 5 — The statistics you actually need",
      output: "Approved research report by Jun 4 — last obligation before qual month",
      tags: ["analysis", "report", "crunch zone 2"]
    },
    {
      n: 6, name: "Defense + final submission", status: "todo",
      window: "Jun 5 – Aug 20, 2027",
      official: "Defense Aug 13, 2027 · Final report after feedback Aug 20, 2027",
      internal: "Defense prep starts after the last qual exam paper",
      tasks: [
        "Slides from template; anticipated-questions bank",
        "Two mock defenses with the group",
        "Incorporate committee feedback; submit final report"
      ],
      academic: "Module 6 — Presenting and defending",
      output: "Defended, final approved report 🎓",
      tags: ["defense"]
    }
  ],
  risks: [
    { title: "Crunch zone 1 — Feb–Mar 2027", text: "The proposal is written while rotations continue. Mitigation: literature review starts in January with a matrix from day 1, so the proposal background is mostly assembled, not invented." },
    { title: "Crunch zone 2 — Apr 13 to Jun 4, 2027 (biggest risk)", text: "Ethics, collection, analysis, and a full report in ~7 weeks — colliding with the start of qual study. Engineering controls: collection hard-stops Apr 30; report done by May 20; everything data-independent finished before April (pipeline pre-built, chapters pre-written, results shells waiting)." },
    { title: "Qual lockdown — Jun–Jul 2027", text: "Qualification exam season: zero research obligations except genuine emergencies. The report was approved Jun 4. Defense prep starts after the last exam paper; defense is Aug 13." }
  ],
  help: [
    "<b>Confused about a step?</b> Read the matching academy module in the repo (Module 0 for topic selection — 25 min read), or ask the research bot in Telegram.",
    "<b>Finished a task?</b> Send it to the bot for review before it counts as done. Your status on this page updates after verification.",
    "<b>Found new info from school?</b> Tell the bot or the manager — deadlines and rules live in this roadmap and must stay accurate.",
    "<b>Deep methodology questions?</b> The Kiro workspace chat remains the senior review layer for big decisions."
  ]
};
