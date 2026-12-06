/* ===== The Syro Awards: settings shared by the homepage and the voting page ===== */
window.SYRO = {
  phase: "voting",        // "nominations", "voting" or "closed"
  creator: "Syro Kits",   // shown as "Created by ..." (leave "" to hide)
  showDate: "",           // e.g. "December 20 · 7:00 PM EST" (leave "" for "Date coming soon")
  twitch: "",             // full https:// link to the stream
  youtube: "",            // full https:// link to the stream

  // Google Form that receives ballots. Leave id empty and the site runs in preview mode.
  // (made by create-form.gs; votes land in the "The Syro Awards 2026 – Votes" sheet)
  form: {
    id: "1FAIpQLSf7ZbUdbNTNs6C4g0-eToU7zqoPIaeb_bdxT7J6_7lxGblu0Q",
    username: "entry.1976317685",
    entries: {
      fighter: "entry.429965105",
      commleader: "entry.2031538480",
      funniest: "entry.475584785",
      team: "entry.1714251486",
      builder: "entry.2052171208",
      staff: "entry.1856679586",
      duo: "entry.1406608171",
      runner: "entry.1061604318",
      teamleader: "entry.1293052698"
    }
  },

  // The awards. Nominees show as pick-a-card voting (voters can still write in someone else);
  // with no nominees, voters type a name.
  // nominees: [{ name: "Name" }, { name: "Name", img: "nominees/Name.png" }, { name: "A & B", imgs: ["nominees/A.png", "nominees/B.png"] }]
  cats: [
    { id: "fighter",    group: "Players",   name: "Best Fighter",          desc: "The player you never want to run into in a fight.", nominees: [{ name: "Destxys", img: "nominees/Destxys.png" }, { name: "Koltu", img: "nominees/Koltu.png" }, { name: "Sillymeowers", img: "nominees/Sillymeowers.png" }, { name: "Owlperch", img: "nominees/Owlperch.png" }] },
    { id: "commleader", group: "Community", name: "Best Community Leader", desc: "The person who brings everyone together and keeps the community going.", nominees: [{ name: "Lnvay", img: "nominees/Lnvay.png" }, { name: "Pixel858", img: "nominees/Pixel858.png" }, { name: "Jamjar225", img: "nominees/Jamjar225.png" }, { name: "SkTank", img: "nominees/SkTank.png" }] },
    { id: "funniest",   group: "Players",   name: "Funniest Player",       desc: "Always good for a laugh, in game and in chat.", nominees: [] },
    { id: "team",       group: "Teams",     name: "Best Team",             desc: "The team that stood above the rest this year.", nominees: [{ name: "ATBM" }, { name: "Killaura" }, { name: "Tears" }, { name: "Arcane" }] },
    { id: "builder",    group: "Players",   name: "Best Builder",          desc: "The player whose builds everyone stops to look at.", nominees: [] },
    { id: "staff",      group: "Community", name: "Best Staff",            desc: "The staff member who goes above and beyond to help.", nominees: [] },
    { id: "duo",        group: "Teams",     name: "Best Duo",              desc: "Two players who are better together.", nominees: [{ name: "Auraliin & Destxys", imgs: ["nominees/Destxys.png", "nominees/Destxys.png"] }, { name: "ItsMeBugga & Koltu", imgs: ["nominees/ItsMeBugga.png", "nominees/Koltu.png"] }, { name: "Koltu & Lnvay", imgs: ["nominees/Koltu.png", "nominees/Lnvay.png"] }, { name: "Destxys & DuckInASuit", imgs: ["nominees/Destxys.png", "nominees/DuckInASuit.png"] }, { name: "SkTank & Ertu", imgs: ["nominees/SkTank.png", "nominees/Ertu.png"] }] },
    { id: "runner",     group: "Players",   name: "Best Runner",           desc: "The player nobody can catch.", nominees: [] },
    { id: "teamleader", group: "Teams",     name: "Best Team Leader",      desc: "The leader who keeps their team organised and winning.", nominees: [{ name: "Koltu", img: "nominees/Koltu.png" }, { name: "Destxys", img: "nominees/Destxys.png" }, { name: "Izempy", img: "nominees/Izempy.png" }, { name: "ItsMeBugga", img: "nominees/ItsMeBugga.png" }] }
  ]
};
