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

     today: {
    show: true,
    endpoint: "https://script.google.com/macros/s/AKfycbxn8VieHpPP4ScfWOSl7Jen2lkpiYNeAR_Q9Ayuxf6mtlDJh44WFCNVpXZLgkJUfY9vXQ/exec",                 // ← LINK 11: Atrium Today web app (/exec)
    tasksUrl: "https://tasks.google.com",
    switchToTomorrowAt: 16,
  },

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
          url: "https://script.google.com/a/macros/fdmc.school.nz/s/AKfycbxceksBb-iBk8puJAmoYerzC5AE0-gv94i3JfdK9NTtZlOawfdvCAyKv_fmuvfHYU9Vyg/exec",            // ← LINK 1: Signum web app (/exec)  – see SETUP.md
        },
                 {
          name: "KAMAR",
          tagline: "Attendance, student records and markbooks.",
          icon: "school",
          url: "",            // ← LINK 12: KAMAR web portal
        },
        {
          name: "Google Classroom",
          tagline: "Your classes, assignments and grades.",
          icon: "classroom",
          url: "https://classroom.google.com",
        },
                 {
          name: "Gmail",
          tagline: "Your FDMC school email.",
          icon: "mail",
          url: "https://mail.google.com",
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
            { label: "Add a question", url: "https://forms.gle/9H6X8YQ2JUzDbxLR8" },   // ← LINK 2: Add-a-question Google Form
          ],
        },
        {
          name: "Prism",
          tagline: "A differentiated quiz in two minutes – every student gets their own numbers, online or on paper.",
          icon: "prism",
          note: "Opens the Sheet → Prism › Make a quiz…",
          personal: true,
          badge: "Personal",
          url: "https://docs.google.com/spreadsheets/d/1PSIMCm2O2DSdShZ_HJ1JgEVOVri6FmR96HnXpA-Y89M/edit?gid=2038279267#gid=2038279267",            // ← LINK 3: Prism Google Sheet
        },
      ],
      linksTitle: "Maths department Drive",
      links: [
        // ← LINK 4+: add one line per Drive folder, e.g.
        // { label: "Year 9 Resources", url: "https://drive.google.com/drive/folders/..." },
        { label: "2026 Maths Drive", url: "https://drive.google.com/drive/folders/1ffgqi-HQOvBCmUYMe4rjc7WO47O_IWyG" },
         { label: "Yr 9 Maths", url: "https://drive.google.com/drive/folders/1VHpV29ahw0k2Koz4zlfggzWkUbIpfqsZ" },
         { label: "Yr 10 Maths", url: "https://drive.google.com/drive/folders/1FAEsn0xs-WVd4-dzTcG2-i-giqBztwQj" },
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
          url: "https://script.google.com/macros/s/AKfycbyPrV_pfm_8jZDWk7-4XSy8PgyaG8r1HrX2pl9CYAsrE0Al7dP7b9hzZON7Tx1CeAVQ/exec",            // ← LINK 5: Foundation Members & Leads app (/exec)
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
        { label: "Signum – Apps Script",            url: "https://script.google.com/home/projects/1XyRJUvF9PgxAqfVzKRrWT3p3xIR8CLG2X9Th7lB9cKYq7zV8ZHOZnuh9/edit" },  // ← LINK 6
        { label: "Signum – Drive folder",           url: "https://drive.google.com/drive/folders/1fQ6dvV2zru1vVpqjQELLizH__BuURWhM" },  // ← LINK 7
        { label: "Mahi Tīmatanga – Question library", url: "https://docs.google.com/spreadsheets/d/1GGYvsOVYUZQXhwZZu42WM2H-Q6CRX0qLHcQYloDlKMw/edit?gid=1552043361#gid=1552043361" },  // ← LINK 8
        { label: "Mahi Tīmatanga – GitHub repo",    url: "https://github.com/nicksiffleet-gif/mahi-timatanga" },
        { label: "Prism – Quizzes folder",          url: "https://drive.google.com/drive/folders/1lAuGavKfp4z_AlNedWHfscxiTiDkMFgg" },  // ← LINK 9
        { label: "Foundation – Database Sheet",     url: "https://docs.google.com/spreadsheets/d/1TWlPYuVhgLUmSe7YGhyZnzH6EEslncYoRkHPYZdIivw/edit?gid=581073598#gid=581073598" },  // ← LINK 10
        { label: "Atrium – GitHub repo",            url: "https://github.com/nicksiffleet-gif/atrium" },
      ],
    },

  ],
};
