// Client logos for the homepage logo strip (owner's uploads, Dec 3, 2026), replacing the tool logos there;
// the solution pages keep the tools (data/tools.js). Files in public/brand/clients/: empty margins were cut
// away and the two very large ones reduced to 600px wide; the artwork and colours are unchanged. The owner's
// second ARCHCONS upload was the same file.
// width/height: the file's pixels. box: the largest size it is shown at inside the shared logo area, set per
// logo so they look similar in weight. tone "white": mostly white artwork, shown in a muted grey at rest; on
// hover its card turns a soft dark so the true colours can be seen. tone "light": pale colours, darkened while
// shown in grey.
// Homepage heading above these logos (owner asked for a partner heading, Dec 3, 2026). The names are not shown;
// they are each logo's text alternative.
export const clientsTitle = "Our partners.";

// Each partner is listed once. Both rows show all of them, each in its own shuffled order (owner, Dec 4, 2026),
// so a row runs through every logo before one comes round again.
const clients = [
  { name: "Akshaya Holidays", logo: "akshaya-holidays", width: 600, height: 239, box: [96, 39], tone: "white" },
  { name: "Texel", logo: "texel", width: 600, height: 132, box: [108, 25] },
  { name: "ARCHCONS", logo: "archcons", width: 613, height: 190, box: [108, 34], tone: "white" },
  { name: "VJuice", logo: "vjuice", width: 157, height: 70, box: [84, 38] },
  { name: "unthink.ai", logo: "unthink", width: 530, height: 81, box: [116, 20] },
  { name: "Millennium Tours", logo: "millennium-tours", width: 124, height: 54, box: [88, 39], tone: "white" },
  { name: "Oats & Co. Dubai", logo: "oats-and-co", width: 457, height: 121, box: [110, 30], tone: "light" },
];

const ROW_ORDER = [
  ["akshaya-holidays", "texel", "archcons", "unthink", "millennium-tours", "oats-and-co", "vjuice"],
  ["unthink", "millennium-tours", "oats-and-co", "archcons", "vjuice", "akshaya-holidays", "texel"],
];

export const clientRows = ROW_ORDER.map((order) => order.map((logo) => clients.find((client) => client.logo === logo)));
