# Atrium – setup guide

Atrium is a home page for FDMC teaching tools. It's hosted free on **GitHub Pages**, the same way as Mahi Tīmatanga.

**The files**

| File | What it is | Do you edit it? |
|---|---|---|
| `index.html` | The page: design, search and layout | Normally no |
| `links.js` | **Every link, card and section** | **Yes, this is the only file you edit** |
| `crest.png` | FDMC crest, shown in the header and on phone home screens | No |
| `favicon.png` | Small crest for the browser tab | No |
| `SETUP.md` | This guide | Optional |

---

## Step 1 – Create the GitHub repo (about 5 minutes)

1. Sign in to **github.com** as **nicksiffleet-gif**.
2. Click **+** (top right), then **New repository**.
   - Repository name: `atrium`
   - Visibility: **Public**. Free GitHub Pages needs a public repo. Only the list of links is visible; every tool still needs its own sign-in.
   - Tick **Add a README file**.
   - Click **Create repository**.
3. In the new repo, click **Add file → Upload files**. Drag in `index.html`, `links.js`, `crest.png`, `favicon.png` and `SETUP.md`, then click **Commit changes**.
4. Go to **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**
   - Click **Save**.
5. Wait about 2 minutes. Atrium will be at:
   **https://nicksiffleet-gif.github.io/atrium/**

Cards with no link yet show as grey **"Link needed"**. That's expected; step 3 fills them in.

---

## Step 2 – How to edit `links.js`

1. In the repo, click **links.js**, then the **pencil ✏️** (top right of the file).
2. Find the line marked `← LINK n` and paste the link **between the quotes**:
   ```js
   url: "",                                                        // before
   url: "https://script.google.com/a/macros/fdmc.school.nz/s/AKfy…/exec",  // after
   ```
3. Click **Commit changes…**, then **Commit changes**.
4. Wait about 1–2 minutes, then reload Atrium. If the old version still shows, do a hard refresh: **Cmd + Shift + R** on a Mac, **Ctrl + F5** on Windows.

> **If the page goes blank or shows a red "can't read links.js" message,** a comma or quote mark got deleted. Open the file's **History**, compare it with the last version, and fix it. Every line inside `{ … }` ends with a comma, and every link sits inside "double quotes".

---

## Step 3 – Where each link goes, and where to find it

Use these links:

- the **launch** link for a tool (the URL ending `/exec`), never `/dev`;
- the **view/share** link for a Sheet, Form or folder, not an edit or pre-filled response link.

### LINK 1 – Signum (web app)
- **Goes in:** `links.js` → *Every day* → Signum → `url: ""`
- **Find it:**
  1. Open the **Signum** Apps Script project (script.google.com → Signum).
  2. Click **Deploy → Manage deployments**.
  3. Select the active **Web app** deployment and copy the **Web app URL**.
- **What it looks like:** `https://script.google.com/a/macros/fdmc.school.nz/s/…/exec`
- **Shortcut:** it's the same link as your *Signum* bookmark on your Mac.

### LINK 2 – Mahi Tīmatanga "Add a question" form
- **Goes in:** *Maths* → Mahi Tīmatanga → `extra` → "Add a question" → `url: ""`
- **Find it** (any one of these):
  1. Open the form **"Mahi Tīmatanga – Add a question"** in your **My Drive** → **Send** → the 🔗 link tab → tick **Shorten URL** → **Copy**.
  2. Or, in the library Sheet, open **Extensions → Apps Script** and run `testSetup()`. Then **View → Logs** shows the form link.
- **What it looks like:** `https://docs.google.com/forms/d/e/…/viewform`, or `https://forms.gle/…`
- ⚠️ Use the **viewform / forms.gle** link, never the `/edit` link.

### LINK 3 – Prism (Google Sheet)
- **Goes in:** *Maths* → Prism → `url: ""`
- **Find it:** open your Prism Sheet (suggested name "Prism quizzes") and copy the address bar, up to and including `/edit`.
- **What it looks like:** `https://docs.google.com/spreadsheets/d/1AbC…xyz/edit`

### LINK 4 onwards – Maths department Drive folders
- **Goes in:** *Maths* → `links: [ … ]`. Use one line per folder:
  ```js
  links: [
    { label: "Maths shared drive", url: "https://drive.google.com/drive/folders/…" },
    { label: "Year 9 Resources",   url: "https://drive.google.com/drive/folders/…" },
    { label: "Assessments",        url: "https://drive.google.com/drive/folders/…" },
  ],
  ```
- **Find it:** in Google Drive, open the folder and copy the address bar. Or right-click the folder → **Share → Copy link**.
- **Shared drive (top level):** open it from **Shared drives** in the left menu and copy the address bar.
- The same pattern works for a single file, such as a scheme or a booking sheet.

### LINK 5 – FDMC Foundation app (web app)
- **Goes in:** *Extra-curricular* → FDMC Foundation → `url: ""`
- **Find it:**
  1. Open the **FDMC Foundation Database** Sheet → **Extensions → Apps Script**.
  2. Click **Deploy → Manage deployments**.
  3. Select the active **"FDMC Foundation Database 0.x"** deployment and copy the **Web app URL**.
- It should also be in the Sheet's **Settings** tab as "App link". Check the two match.
- **What it looks like:** `https://script.google.com/macros/s/…/exec`

### LINKS 6–10 – Behind the scenes (only shown in My view)

| Link | Label in `links.js` | Where to find it |
|---|---|---|
| 6 | Signum – Apps Script | Open the Signum project at script.google.com and copy the address bar (`https://script.google.com/home/projects/…/edit`) |
| 7 | Signum – Drive folder | Open the **Signum** folder in My Drive and copy the address bar |
| 8 | Mahi Tīmatanga – Question library | Open the **question library Sheet** on the FDMC shared drive and copy the address bar |
| 9 | Prism – Quizzes folder | Open the **Quizzes** folder in My Drive and copy the address bar |
| 10 | Foundation – Database Sheet | Open the **FDMC Foundation Database** Sheet and copy the address bar. The handover has a URL from a screenshot, but copy it fresh, because some characters were unclear |

You can add more Behind the scenes links the same way, e.g. "Prism – Apps Script", "Foundation – Apps Script", or Signum Content.

---

## Step 4 – Staff view and My view

Atrium has two views:

- **Staff view (default):** what any FDMC teacher sees. It hides anything marked `personal: true`: Signum, Prism, the Foundation app and Behind the scenes.
- **My view:** shows everything.

**To switch on My view on your own devices,** open Atrium once with `?me=1` on the end:
**https://nicksiffleet-gif.github.io/atrium/?me=1**

That browser remembers it. Bookmark that link, or set it as your browser homepage. You can also switch with the button at the bottom of the page.

> My view is a **convenience, not security.** Anyone could add `?me=1`. That's fine: they'd only see links, and each tool still blocks them with its own sign-in. Never put anything secret in `links.js`, such as KAMAR calendar feed links, API keys or passwords. The repo is public.

---

## Step 5 – Adding things later

**A new card** (copy an existing one and edit it):
```js
{
  name: "Science Starters",
  tagline: "One line about what it does.",
  icon: "book",          // star, prism, clock, laurel, form, sheet, folder, code,
                         // classroom, drive, globe, heart, mail, book, plus
  badge: "New",          // optional
  personal: false,       // true = My view only
  url: "https://…",
  extra: [ { label: "Teacher guide", url: "https://…" } ],   // optional small links
},
```

**Other subjects in 2027:** in the *Other subjects* section, delete the "Coming in 2027" card and add real cards. Or copy the whole *Maths* section block, change `id: "maths"` to e.g. `id: "science"`, and change its title. That gives each subject its own section.

**Change the order:** move a whole `{ … },` block up or down. Sections and cards show in the order they appear in the file.

**Phone/iPad home screen:** open Atrium in Safari → **Share → Add to Home Screen**. The FDMC crest becomes the icon.

---

## Step 6 – Opening Atrium to the maths department, then all staff

Do these checks before you share the link.

| Tool | Ready for other staff? | What to do first |
|---|---|---|
| **Mahi Tīmatanga** | ✅ Yes | Nothing. The web version is public, and the form needs FDMC sign-in. |
| **Google Classroom / Drive** | ✅ Yes | Nothing. |
| **Maths Drive links** | ✅ For maths staff | Check the folders are shared with the department. Others will get "request access". |
| **Prism** | ⚠️ Not yet | It's a single-teacher Sheet. For colleagues, the clean option is a **copy link**: change `/edit` at the end of the Sheet URL to `/copy`. Each teacher who clicks gets their own Prism Sheet, then runs **Prism › Set up / repair sheets**. First make sure your Sheet is shared "FDMC – anyone with the link can view", and that it doesn't hold student data they'd copy too. Use a clean template copy with empty Responses/Versions tabs. Then add a second card with `personal: false`. |
| **Signum** | ❌ Not until Part 5 | Its deployment is "Only myself". Keep it `personal: true`, or change the badge to "Coming soon for staff" once Part 5 starts. |
| **FDMC Foundation** | ❌ Board/admin only | Keep it `personal: true`. Board members use their own app link, not Atrium. |
| **Behind the scenes** | ❌ Never | Keep it `personal: true`. |

When Atrium is for all staff, consider moving the repo to a school-owned GitHub account, or adding a second maintainer, so it doesn't depend only on you.

---

## Quick troubleshooting

| Problem | Fix |
|---|---|
| Change doesn't show | Wait 2 minutes, then hard refresh (Cmd+Shift+R) |
| Page is blank or shows a red message | A comma or quote is missing in `links.js`. Check the last edit |
| Signum/Foundation link says "unable to open the file" | You're probably signed in to several Google accounts. Open the link in a window signed in only to your FDMC account, and make sure it's the `/exec` link, not `/dev` |
| Card says "Link needed" | Its `url: ""` is still empty |
| Search | Press **/** to jump to search, **Enter** opens the first match, **Esc** clears |
