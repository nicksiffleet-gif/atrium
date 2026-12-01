/* =====================================================================
   ATRIUM – LINKS FILE
   This is the only file you need to edit to add or change links.
   ---------------------------------------------------------------------
   HOW IT WORKS
   • Each section has a list of "items" (big cards) and/or "links"
     (small link chips, good for Drive folders).
   • Paste a link between the quotes after  url:  e.g.  url: "https://..."
   • If a url is left as ""  the card shows as "Link needed" (greyed out).
   • personal: true  → only shown in "My view" (see SETUP.md, step 4).
     Use this for things other staff can't open or shouldn't see.
   • Icons available: star, prism, clock, laurel, form, sheet, folder,
     code, classroom, drive, globe, heart, mail, book, plus
   • Badges are optional short labels, e.g. badge: "Board only"
   • Keep every comma and quote mark – if the page goes blank after an
     edit, a missing comma or quote is almost always the reason.
   ===================================================================== */

window.ATRIUM = {

  title: "Atrium",
  subtitle: "FDMC teaching tools",
  prayer: "Let us remember we are in the holy presence of God",

  sections: [

    /* ------------------------------------------------------------------ */
    {
      id: "everyday",
      title: "Every day",
      blurb: "Planning, marking and the places you open every period.",
      items: [
        {
          name: "Signum",
          tagline: "Plan, mark and follow up every class in one quick daily planner.",
          icon: "star",
          badge: "Personal",
          personal: true,
          url: "",            // ← LINK 1: Signum web app (/exec)  – see SETUP.md
        },
        {
          name: "Google Classroom",
          tagline: "Your classes, assignments and grades.",
          icon: "classroom",
          url: "https://classroom.google.com",
        },
        {
          name: "Google Drive",
          tagline: "My Drive and the FDMC shared drives.",
          icon: "drive",
          url: "https://drive.google.com",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "maths",
      title: "Maths",
      blurb: "Starters, quizzes and the department's shared resources.",
      items: [
        {
          name: "Mahi Tīmatanga",
          tagline: "Five-question starters with a countdown timer, from the shared FDMC question bank.",
          icon: "clock",
          url: "https://nicksiffleet-gif.github.io/mahi-timatanga/",
          extra: [
            { label: "Add a question", url: "" },   // ← LINK 2: Add-a-question Google Form
          ],
        },
        {
          name: "Prism",
          tagline: "A differentiated quiz in two minutes – every student gets their own numbers, online or on paper.",
          icon: "prism",
          note: "Opens the Sheet → Prism › Make a quiz…",
          personal: true,
          badge: "Personal",
          url: "",            // ← LINK 3: Prism Google Sheet
        },
      ],
      linksTitle: "Maths department Drive",
      links: [
        // ← LINK 4+: add one line per Drive folder, e.g.
        // { label: "Year 9 Resources", url: "https://drive.google.com/drive/folders/..." },
        { label: "Maths shared drive", url: "" },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "subjects",
      title: "Other subjects",
      blurb: "Room to grow for 2027.",
      items: [
        {
          name: "Coming in 2027",
          tagline: "Tools and resources for other subjects will appear here.",
          icon: "plus",
          placeholder: true,
          url: "",
        },
      ],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "extra",
      title: "Extra-curricular",
      blurb: "The FDMC Old Boys Foundation and other roles beyond the classroom.",
      items: [
        {
          name: "FDMC Foundation",
          tagline: "Look up any old boy, check membership and follow up leads – from your phone.",
          icon: "laurel",
          badge: "Board only",
          personal: true,
          url: "",            // ← LINK 5: Foundation Members & Leads app (/exec)
          extra: [
            { label: "Foundation website", url: "https://fdmcfoundation.co.nz/" },
            { label: "Membership (Raisely)", url: "https://fdmc-foundation-membership.raiselysite.com/" },
            { label: "Mailchimp", url: "https://login.mailchimp.com/" },
          ],
        },
      ],
      links: [],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "admin",
      title: "Behind the scenes",
      blurb: "Sheets and scripts for fixing and updating the tools. Only shown in My view.",
      personal: true,
      collapsed: true,
      items: [],
      links: [
        { label: "Signum – Apps Script",            url: "" },  // ← LINK 6
        { label: "Signum – Drive folder",           url: "" },  // ← LINK 7
        { label: "Mahi Tīmatanga – Question library", url: "" },  // ← LINK 8
        { label: "Mahi Tīmatanga – GitHub repo",    url: "https://github.com/nicksiffleet-gif/mahi-timatanga" },
        { label: "Prism – Quizzes folder",          url: "" },  // ← LINK 9
        { label: "Foundation – Database Sheet",     url: "" },  // ← LINK 10
        { label: "Atrium – GitHub repo",            url: "https://github.com/nicksiffleet-gif/atrium" },
      ],
    },

  ],
};
