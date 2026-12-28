// Distillery visiting guides: one page each at /distilleries/<slug>.
// Facts checked 18 December 2026 against the distilleries' own sites, VisitScotland,
// Diageo press releases and trade press (see copy/smas-distillery-pages-claims.md).
// Perishable details (opening hours, prices, tour names) are left out on purpose:
// every page sends visitors to the distillery's own site to check before travelling.

export type Guia = {
  slug: string
  nome: string
  regiao: "Speyside" | "Islay" | "Campbeltown" | "Lowland" | "Highland"
  local: string
  fundada: string
  dono?: string
  estilo: string
  site: string
  descricao: string
  intro: string
  historia: string[]
  whisky: string[]
  provar: string[]
  visita: string[]
  artigo?: string
  /** false while there is no photo of the distillery yet (a sea-chart panel shows instead). */
  foto?: false
  /** What the picture shows, when it is a drawing of ours and not a photo of the distillery. */
  desenho?: string
}

/** The picture for a distillery. Drawings carry a version, because browsers keep pictures for a week. */
export function imagemGuia(g: { slug: string; desenho?: string }): string {
  return `/img/site/dist/${g.slug}.webp${g.desenho ? "?v=2" : ""}`
}

/** "Lowland" → "Lowlands", "Highland" → "Highlands". */
export function nomeRegiao(r: string): string {
  return r === "Lowland" || r === "Highland" ? `${r}s` : r
}

export const GUIAS: Guia[] = [
  {
    slug: "aberlour",
    nome: "Aberlour",
    regiao: "Speyside",
    local: "Aberlour, Moray",
    fundada: "1879",
    dono: "Chivas Brothers (Pernod Ricard)",
    estilo: "Rich and sherried, with red fruit and spice",
    site: "https://www.aberlour.com",
    descricao: "Visiting Aberlour Distillery in Speyside: its history, the sherried whiskies to try, including A'bunadh, and what to know before you book a tour.",
    intro: "Aberlour sits in the village of the same name, where the Lour burn runs into the River Spey. It's one of the best-loved names in Speyside, known for generous, sherried single malts.",
    historia: [
      "Whisky was being made around Aberlour from the 1820s, but the distillery you visit today dates from 1879, when local banker James Fleming built it beside the Lour burn. A fire in 1898 meant much of it had to be rebuilt.",
      "The distillery has been part of the Pernod Ricard family since the 1970s and is run by Chivas Brothers.",
    ],
    whisky: [
      "Aberlour is matured in a mix of traditional oak and sherry casks, which gives the house style its rich red fruit, toffee and warm spice.",
      "Its best-known bottling is A'bunadh, Gaelic for \"the original\". It's bottled at cask strength from Oloroso sherry casks and released in numbered batches, so each one is a little different.",
    ],
    provar: ["Aberlour 12 Year Old", "Aberlour 16 Year Old", "Aberlour A'bunadh (cask strength)"],
    visita: [
      "Aberlour's visitor centre has a five-star VisitScotland rating. Tours are small and finish with a proper tasting, so book ahead, especially in spring and summer.",
      "The village makes a good base for exploring Speyside, with Glenfarclas and Cragganmore a short drive away.",
    ],
    artigo: "aberlour-distillery",
  },
  {
    slug: "annandale",
    nome: "Annandale",
    regiao: "Lowland",
    local: "Annan, Dumfries and Galloway",
    fundada: "1836 (reopened 2014)",
    dono: "Annandale Distillery Company",
    estilo: "Unpeated and fruity, or peated and smoky",
    site: "https://www.annandaledistillery.com",
    descricao: "Visiting Annandale Distillery near Annan: the story of its 2014 revival, the Man O'Words and Man O'Sword single malts, and tips for your trip.",
    intro: "Annandale is a historic distillery near Annan in the far south of Scotland, brought back to life after nearly a century of silence. It's an easy stop if you're driving into Scotland from the south.",
    historia: [
      "George Donald founded the distillery in 1836. Later in the century it was bought by John Walker & Sons, the Johnnie Walker company, and it fell silent in the early twentieth century.",
      "In 2007 Professor David Thomson and Teresa Church bought the old buildings and began a careful restoration. Spirit flowed again in November 2014.",
    ],
    whisky: [
      "Annandale makes two styles. Man O'Words is unpeated and named after Robert Burns, who spent his last years nearby in Dumfries. Man O'Sword is peated and named after Robert the Bruce, who has strong links to Annandale.",
    ],
    provar: ["Man O'Words (unpeated)", "Man O'Sword (peated)"],
    visita: [
      "The restored sandstone buildings are a big part of the visit, and the tours cover the history of the site as well as the whisky. Check tour times on the distillery's website before you travel.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "ardbeg",
    nome: "Ardbeg",
    regiao: "Islay",
    local: "Near Port Ellen, Isle of Islay",
    fundada: "1815",
    dono: "The Glenmorangie Company (LVMH)",
    estilo: "Heavily peated, smoky and surprisingly sweet",
    site: "https://www.ardbeg.com",
    descricao: "Visiting Ardbeg Distillery on Islay: its history, the smoky whiskies to try, from the Ten to Uigeadail and Corryvreckan, and what to know before you go.",
    intro: "Ardbeg is one of the three famous distilleries on Islay's south coast, along with Laphroaig and Lagavulin. It's known around the world for big peat smoke balanced by sweetness.",
    historia: [
      "There was distilling on the site in the late 1700s, and John MacDougall founded Ardbeg officially in 1815. After a long working life it closed in 1981 and ran only on and off through the following years.",
      "The Glenmorangie Company bought it in 1997 and brought it back to full production. Glenmorangie is now part of the luxury group LVMH.",
    ],
    whisky: [
      "Ardbeg is heavily peated, yet the spirit has a sweetness and fruitiness that keeps the smoke from being harsh. The Ten Years Old is the classic. Uigeadail adds sherry casks for a richer dram, and Corryvreckan is named after the famous whirlpool between Jura and Scarba.",
    ],
    provar: ["Ardbeg Ten Years Old", "Ardbeg Uigeadail", "Ardbeg Corryvreckan"],
    visita: [
      "The distillery sits right on the shore, and the Old Kiln Café is a popular lunch stop. You can walk the coastal path between Laphroaig, Lagavulin and Ardbeg, which is a lovely way to see all three.",
      "Islay gets very busy during the Fèis Ìle festival in late May, so book tours and travel well ahead then.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "auchentoshan",
    nome: "Auchentoshan",
    regiao: "Lowland",
    local: "Clydebank, near Glasgow",
    fundada: "1823",
    dono: "Suntory Global Spirits",
    estilo: "Light, smooth and citrusy (triple distilled)",
    site: "https://www.auchentoshan.com",
    descricao: "Visiting Auchentoshan Distillery near Glasgow: why it's triple distilled, its history through the Clydebank Blitz, the whiskies to try and visiting tips.",
    intro: "Auchentoshan stands on the edge of Glasgow, near the Erskine Bridge. It's famous for triple distilling all of its spirit, which is rare in Scotland and gives a light, smooth style.",
    historia: [
      "The distillery was licensed in 1823. During the Second World War it was badly damaged in the Clydebank Blitz of 1941, along with much of the town around it, and was later rebuilt.",
      "Morrison Bowmore bought it in 1984, and it has been part of the Suntory family since the 1990s.",
    ],
    whisky: [
      "Most Scotch is distilled twice. Auchentoshan distils three times, which makes a lighter, smoother spirit with notes of citrus, vanilla and toasted nuts. It's a gentle place to start if you're new to single malt.",
    ],
    provar: ["Auchentoshan American Oak", "Auchentoshan 12 Year Old", "Auchentoshan Three Wood"],
    visita: [
      "Auchentoshan has a visitor centre with tours and tastings, and it's easy to reach from Glasgow. Production has been paused at times recently, so check what's running on the day on the distillery's website.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "benromach",
    nome: "Benromach",
    regiao: "Speyside",
    local: "Forres, Moray",
    fundada: "1898 (reopened 1998)",
    dono: "Gordon & MacPhail",
    estilo: "Gentle smoke with fruit and malt",
    site: "https://www.benromach.com",
    descricao: "Visiting Benromach Distillery in Forres: how Gordon & MacPhail revived it, its lightly smoky Speyside whisky, and what to know before you visit.",
    intro: "Benromach is one of the smallest distilleries in Speyside, on the edge of the town of Forres. It makes whisky in the older Speyside style, with a gentle touch of peat smoke.",
    historia: [
      "Benromach was built in 1898. It had a stop-start life and was closed in 1983, with most of its equipment removed.",
      "The Elgin whisky merchants Gordon & MacPhail bought the empty buildings in 1993 and restored them. The distillery reopened in 1998, its centenary year, in a ceremony led by the then Prince Charles.",
    ],
    whisky: [
      "Benromach aims for the style of Speyside whisky made before the 1960s, when a little peat smoke was common. Expect malt, orchard fruit and soft smoke.",
    ],
    provar: ["Benromach 10 Year Old", "Benromach 15 Year Old", "Benromach Peat Smoke"],
    visita: [
      "Benromach runs tours all year, from a classic tour to longer experiences. Tours and tastings are for adults only. Opening days change with the seasons, so check the website before you travel.",
    ],
    artigo: "speyside-whisky",
  },
  {
    slug: "bladnoch",
    nome: "Bladnoch",
    regiao: "Lowland",
    local: "Near Wigtown, Dumfries and Galloway",
    fundada: "1817",
    estilo: "Light, grassy and fruity Lowland style",
    site: "https://www.bladnoch.com",
    descricao: "Visiting Bladnoch Distillery near Wigtown, one of Scotland's most southerly distilleries: its long history, its whisky, and what to check before you go.",
    intro: "Bladnoch sits on the River Bladnoch, just outside Wigtown, Scotland's National Book Town. It's one of the most southerly distilleries in the country.",
    historia: [
      "Bladnoch was founded in 1817 and has changed hands many times since, with several long silent spells.",
      "After a spell in administration in 2014, Australian businessman David Prior bought it in 2015 and restarted production. A new visitor centre and café opened in 2019.",
    ],
    whisky: [
      "Bladnoch makes single malts in the soft, fruity Lowland style, as well as blended whisky.",
    ],
    provar: ["Bladnoch 10 Year Old", "Bladnoch single cask releases"],
    visita: [
      "Tours have been by appointment and opening days have changed in recent years, so check the distillery's website before you set off. Wigtown's bookshops make it a lovely day out either way.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "bowmore",
    nome: "Bowmore",
    regiao: "Islay",
    local: "Bowmore, Isle of Islay",
    fundada: "1779",
    dono: "Suntory Global Spirits",
    estilo: "Medium peat with tropical fruit and sea air",
    site: "https://www.bowmore.com",
    descricao: "Visiting Bowmore Distillery on Islay, one of Scotland's oldest: its floor maltings, the No. 1 Vaults, the whiskies to try and tips for your visit.",
    intro: "Bowmore stands in the island's main village, right on the shore of Loch Indaal. Founded in 1779, it's one of the oldest working distilleries in Scotland.",
    historia: [
      "John Simson founded Bowmore in 1779. Its oldest warehouse, the No. 1 Vaults, sits partly below sea level on the loch shore and is one of the oldest whisky stores in the country.",
      "Bowmore is one of the few distilleries that still malts some of its own barley on traditional malting floors. It has been part of the Suntory family since the 1990s.",
    ],
    whisky: [
      "Bowmore sits between the gentle and the very smoky Islays. Expect medium peat smoke with honey, tropical fruit and a salty sea breeze.",
    ],
    provar: ["Bowmore 12 Year Old", "Bowmore 15 Year Old", "Bowmore 18 Year Old"],
    visita: [
      "Bowmore is the easiest Islay distillery to reach on foot from the village, and tours often include the malting floors and the kiln. Book ahead in summer and during Fèis Ìle in late May.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "bunnahabhain",
    nome: "Bunnahabhain",
    regiao: "Islay",
    local: "Near Port Askaig, Isle of Islay",
    fundada: "1881",
    estilo: "Mostly unpeated: nutty, fruity and coastal",
    site: "https://bunnahabhain.com",
    descricao: "Visiting Bunnahabhain Distillery on Islay: the unpeated Islay malt, its remote bay with views of Jura, the whiskies to try and tips for your visit.",
    intro: "Bunnahabhain (say \"boo-na-HAH-venn\") sits in a remote bay on Islay's north-east coast, looking across the Sound of Islay to the Paps of Jura. It's the Islay malt for people who think they don't like smoke.",
    historia: [
      "The distillery was built in 1881 in a spot so remote that a pier, a road and houses for the workers had to be built with it.",
    ],
    whisky: [
      "Most Bunnahabhain is unpeated, which makes it unusual on Islay. The house style is nutty, fruity and gently salty, often with sherry cask richness. It also makes some peated releases for smoke lovers.",
    ],
    provar: ["Bunnahabhain 12 Year Old", "Bunnahabhain 18 Year Old", "Bunnahabhain Toiteach A Dhà (peated)"],
    visita: [
      "A new visitor centre opened in 2021, and you can drop in without booking to enjoy the view. Tours and tastings are small and fill up, so book ahead. The warehouse tasting, straight from the cask, is a favourite.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "caol-ila",
    nome: "Caol Ila",
    regiao: "Islay",
    local: "Near Port Askaig, Isle of Islay",
    fundada: "1846",
    dono: "Diageo",
    estilo: "Peaty, oily and clean, with citrus",
    site: "https://www.malts.com/en-gb/distilleries/caol-ila",
    descricao: "Visiting Caol Ila Distillery on Islay, the island's biggest and the Islay home of Johnnie Walker: its history, the whiskies to try and visiting tips.",
    intro: "Caol Ila (say \"cull-EE-la\") means \"Sound of Islay\" in Gaelic, and the distillery looks straight across that stretch of water to Jura. It's the largest distillery on the island.",
    historia: [
      "Hector Henderson founded Caol Ila in 1846. The distillery was largely rebuilt in the early 1970s, with big windows in the still house looking out over the Sound.",
      "Much of its whisky goes into blends, including Johnnie Walker. Owner Diageo reopened the visitor experience in 2022 as the Islay home of Johnnie Walker.",
    ],
    whisky: [
      "Caol Ila is peaty but clean and bright, with an oily texture and notes of citrus, smoked fish and sea salt. It's a good step up from gentler malts towards the smoky Islays.",
    ],
    provar: ["Caol Ila 12 Year Old", "Caol Ila Distillers Edition"],
    visita: [
      "The views from the still house are some of the best of any distillery. Tours and tastings book up in summer, so reserve ahead, and check times on Diageo's Malts website.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "cardhu",
    nome: "Cardhu",
    regiao: "Speyside",
    local: "Knockando, Moray",
    fundada: "1824",
    dono: "Diageo",
    estilo: "Light, sweet and fruity",
    site: "https://www.malts.com/en-gb/distilleries/cardhu",
    descricao: "Visiting Cardhu Distillery in Speyside, the Speyside home of Johnnie Walker: the story of the Cumming women, the whisky to try and visiting tips.",
    intro: "Cardhu sits high above the River Spey near Knockando. It's the Speyside home of Johnnie Walker, and its story was shaped by two remarkable women.",
    historia: [
      "John Cumming took out a licence to distil on his farm in 1824. His wife Helen is said to have warned neighbours that the excise men were coming by raising a red flag. Later, their daughter-in-law Elizabeth Cumming rebuilt and expanded the distillery.",
      "Elizabeth sold Cardhu to John Walker & Sons in 1893, and it has been at the heart of Johnnie Walker ever since. Owner Diageo reopened it in 2021 after a major refit of the visitor experience.",
    ],
    whisky: [
      "Cardhu is light and sweet, with pear, honey and a little malt. It's an easy, friendly single malt and a good one for newcomers.",
    ],
    provar: ["Cardhu 12 Year Old"],
    visita: [
      "The refreshed visitor centre tells the Cumming family story as well as the Johnnie Walker one. Book tours ahead and check times on Diageo's Malts website.",
    ],
    artigo: "speyside-whisky",
  },
  {
    slug: "clydeside",
    nome: "The Clydeside",
    regiao: "Lowland",
    local: "Glasgow city centre",
    fundada: "2017",
    dono: "Morrison Glasgow Distillers",
    estilo: "Light and fruity Lowland style",
    site: "https://theclydeside.com",
    descricao: "Visiting The Clydeside Distillery in Glasgow: whisky made in the old Pump House on Queen's Dock, its Lowland single malt and tips for your visit.",
    intro: "The Clydeside makes whisky in the old Pump House on Glasgow's Queen's Dock, on the banks of the River Clyde. It's the easiest distillery visit in the city.",
    historia: [
      "The Pump House once worked the swing bridge into Queen's Dock. The dock and pump house were built by John Morrison in the 19th century, and his great-grandson Tim Morrison led the project to turn the building into a distillery.",
      "The distillery opened in 2017 and filled its first casks that December.",
    ],
    whisky: [
      "The Clydeside makes a Lowland single malt in a light, fruity style, using one wash still and one spirit still.",
    ],
    provar: ["The Clydeside single malt (core release)"],
    visita: [
      "There's a visitor centre, café and shop, and several tours, from a classic tour to a chocolate and whisky pairing. It's close to the SEC and the Hydro. Check tour times on the website before you go.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "cragganmore",
    nome: "Cragganmore",
    regiao: "Speyside",
    local: "Ballindalloch, Moray",
    fundada: "1869",
    dono: "Diageo",
    estilo: "Complex: honey, fruit and a whisper of smoke",
    site: "https://www.malts.com/en-gb/distilleries/cragganmore",
    descricao: "Visiting Cragganmore Distillery in Speyside: John Smith's railway distillery, its unusual stills, the whiskies to try and what to know before you go.",
    intro: "Cragganmore sits near Ballindalloch in the heart of Speyside. It's small and quiet, but its whisky is one of the most complex in the region.",
    historia: [
      "John Smith founded Cragganmore in 1869 and chose the site because it sat beside the new Strathspey railway, which made it easy to bring in barley and send out whisky.",
      "In 1988 it was chosen as the Speyside whisky in the Classic Malts, a range picked to show off Scotland's regional styles.",
    ],
    whisky: [
      "Cragganmore's unusual flat-topped spirit stills and old-fashioned worm tub condensers help give it a rich, layered character: honey, dried fruit, malt and a whisper of smoke.",
    ],
    provar: ["Cragganmore 12 Year Old", "Cragganmore Distillers Edition"],
    visita: [
      "Cragganmore is a smaller, quieter visit than some of its neighbours, and tours can be seasonal. Check times and book through Diageo's Malts website before you travel.",
    ],
    artigo: "speyside-whisky",
  },
  {
    slug: "edenmill",
    desenho: "A drawing of an ear of barley on old parchment",
    nome: "Eden Mill",
    regiao: "Lowland",
    local: "Guardbridge, near St Andrews, Fife",
    fundada: "2012",
    estilo: "Gin and single malt whisky",
    site: "https://www.edenmill.com",
    descricao: "Visiting Eden Mill Distillery near St Andrews: gin and single malt made at Guardbridge, its new distillery on the Eden Campus, and tips for your visit.",
    intro: "Eden Mill makes gin and single malt whisky at Guardbridge, a few miles from St Andrews, on the site of an old paper mill by the River Eden.",
    historia: [
      "Eden Mill started in 2012 as a brewery and distillery at Guardbridge. It later built a new, purpose-built distillery on the University of St Andrews' Eden Campus at Guardbridge, which became fully working in 2025.",
    ],
    whisky: [
      "Eden Mill is best known for its gin, and it also makes single malt whisky. Its whisky releases are small batches, so the range changes.",
    ],
    provar: ["Eden Mill single malt (current release)"],
    visita: [
      "Guided gin and whisky tours run at the Guardbridge distillery. Tastings are for adults only, and parking is limited on some days, so check the details on the website before you go. It pairs well with a day in St Andrews or a visit to Kingsbarns.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "glen-grant",
    nome: "Glen Grant",
    regiao: "Speyside",
    local: "Rothes, Moray",
    fundada: "1840",
    dono: "Campari Group",
    estilo: "Light, fresh and fruity, with orchard fruit",
    site: "https://www.glengrant.com",
    descricao: "Visiting Glen Grant Distillery in Rothes: the Major's Victorian garden, the tall stills behind its light style, the whiskies to try and visiting tips.",
    intro: "Glen Grant sits in the Speyside town of Rothes. It's famous for its light, fruity whisky and for the Victorian garden created by the distillery's most colourful owner.",
    historia: [
      "Brothers John and James Grant founded the distillery in 1840. James's son, known as the Major, was a great innovator and traveller. He is said to have had the first electric lights in the Highlands, and he planted the garden that visitors still walk through today.",
      "Glen Grant has been owned by the Italian drinks company Campari since 2006.",
    ],
    whisky: [
      "Tall, slender stills with purifiers help make Glen Grant's light and fresh style: green apple, pear and soft vanilla. It's a lovely introduction to Speyside.",
    ],
    provar: ["Glen Grant Arboralis", "Glen Grant 12 Year Old", "Glen Grant 15 Year Old"],
    visita: [
      "Leave time for the Major's garden and the walk up the glen behind the distillery. Check tour times on the Glen Grant website before you travel.",
    ],
    artigo: "speyside-whisky",
  },
  {
    slug: "glen-moray",
    nome: "Glen Moray",
    regiao: "Speyside",
    local: "Elgin, Moray",
    fundada: "1897",
    dono: "La Martiniquaise",
    estilo: "Light and fruity, with many cask finishes",
    site: "https://www.glenmoray.com",
    descricao: "Visiting Glen Moray Distillery in Elgin: from brewery to distillery, its cask-finished Speyside whiskies, what to try and tips for your visit.",
    intro: "Glen Moray sits on the banks of the River Lossie on the edge of Elgin. It's known for approachable, good-value single malts and for trying lots of different casks.",
    historia: [
      "Glen Moray began life as the West Brewery, run by Robert Thorne & Sons, and was turned into a distillery in 1897.",
      "The French drinks company La Martiniquaise has owned it since 2008.",
    ],
    whisky: [
      "The house style is light and fruity, and Glen Moray likes to experiment with casks. Alongside the classic range you'll find whiskies finished in port, sherry and wine casks.",
    ],
    provar: ["Glen Moray Classic", "Glen Moray 12 Year Old", "Glen Moray cask finishes (port, sherry, wine)"],
    visita: [
      "The visitor centre runs tours and tastings through the year. It usually closes for a short break over Christmas and New Year, so check times on the website before you go.",
    ],
    artigo: "speyside-whisky",
  },
  {
    slug: "glen-scotia",
    nome: "Glen Scotia",
    regiao: "Campbeltown",
    local: "Campbeltown, Kintyre",
    fundada: "1832",
    dono: "Loch Lomond Group",
    estilo: "Maritime, fruity and lightly salty",
    site: "https://www.glenscotia.com",
    descricao: "Visiting Glen Scotia Distillery in Campbeltown, once the whisky capital of the world: its history, the maritime whiskies to try and visiting tips.",
    intro: "Glen Scotia is one of only three working distilleries left in Campbeltown, a town that once had dozens and called itself the whisky capital of the world.",
    historia: [
      "Glen Scotia was founded in 1832. Campbeltown's whisky trade boomed in Victorian times and then collapsed in the early twentieth century, leaving Glen Scotia and Springbank among the few survivors.",
      "It's now owned by the Loch Lomond Group, which has invested in the distillery and opened a visitor centre and shop.",
    ],
    whisky: [
      "Glen Scotia has a maritime character: fruit, vanilla and a light salty tang, sometimes with a touch of smoke.",
    ],
    provar: ["Glen Scotia Double Cask", "Glen Scotia 15 Year Old", "Glen Scotia Victoriana (cask strength)"],
    visita: [
      "The distillery runs daily tours and tastings, plus a walking tour of Campbeltown's whisky history. Book ahead, as walk-ins can't be guaranteed. Combine it with Springbank for a full Campbeltown day.",
    ],
    artigo: "campbeltown-whisky",
  },
  {
    slug: "glenfarclas",
    nome: "Glenfarclas",
    regiao: "Speyside",
    local: "Ballindalloch, Moray",
    fundada: "1836",
    dono: "J. & G. Grant (family owned)",
    estilo: "Rich, sherried and full-bodied",
    site: "https://glenfarclas.com",
    descricao: "Visiting Glenfarclas Distillery in Speyside, family owned since 1865: its sherried whiskies, the 105 cask strength, and what to know before you go.",
    intro: "Glenfarclas sits at the foot of Ben Rinnes in Speyside. It's one of the few distilleries still owned by the same family, the Grants, who bought it in 1865.",
    historia: [
      "Robert Hay was licensed to distil here in 1836. John Grant bought the farm and distillery in 1865, and his family, J. & G. Grant, have run it ever since, now over six generations.",
    ],
    whisky: [
      "Glenfarclas is famous for maturing in sherry casks, which gives a rich, full-bodied whisky with dried fruit, Christmas cake and spice. The 105 is bottled at cask strength and packs a punch.",
    ],
    provar: ["Glenfarclas 10 Year Old", "Glenfarclas 15 Year Old", "Glenfarclas 105 (cask strength)"],
    visita: [
      "Tours end in the Ship's Room, a tasting room panelled with wood from an old ocean liner. Check tour times on the website, especially outside the summer months.",
    ],
    artigo: "speyside-whisky",
  },
  {
    slug: "glenkinchie",
    desenho: "A drawing of a copper still on old parchment",
    nome: "Glenkinchie",
    regiao: "Lowland",
    local: "Pencaitland, East Lothian",
    fundada: "1837",
    dono: "Diageo",
    estilo: "Light, floral and grassy",
    site: "https://www.malts.com/en-gb/distilleries/glenkinchie",
    descricao: "Visiting Glenkinchie Distillery near Edinburgh, the Lowland home of Johnnie Walker: its history, the floral whisky to try and tips for a day trip.",
    intro: "Glenkinchie lies in the farmland of East Lothian, about 15 miles from Edinburgh. It's the Lowland home of Johnnie Walker and an easy day trip from the capital.",
    historia: [
      "Brothers John and George Rate were distilling here by 1837, surrounded by the barley fields of East Lothian.",
      "Glenkinchie became the Lowland whisky in Diageo's Classic Malts range. In 2020 Diageo reopened it with a new visitor experience as the Lowland home of Johnnie Walker.",
    ],
    whisky: [
      "Glenkinchie is light and floral, with fresh grass, lemon and a little honey. It's a good dram for a sunny afternoon.",
    ],
    provar: ["Glenkinchie 12 Year Old", "Glenkinchie Distillers Edition"],
    visita: [
      "The distillery has gardens to wander and a range of tours. It's close enough to Edinburgh for a half-day trip. Book ahead and check times on Diageo's Malts website.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "holyrood",
    nome: "Holyrood",
    regiao: "Lowland",
    local: "Edinburgh",
    fundada: "2019",
    estilo: "Single malt and gin",
    site: "https://holyrooddistillery.co.uk",
    descricao: "Visiting Holyrood Distillery in Edinburgh, in a restored Victorian railway building by Holyrood Park: its whisky and gin, tours and tips for your visit.",
    intro: "Holyrood Distillery sits in a restored Victorian railway building close to Holyrood Park and Arthur's Seat. It's the whisky visit closest to Edinburgh's Old Town.",
    historia: [
      "The distillery opened in 2019. It describes itself as Edinburgh's first single malt distillery since 1925.",
      "In 2026 it paused whisky production, as several distilleries did, but its tours and tastings carry on.",
    ],
    whisky: [
      "Holyrood makes single malt whisky and Height of Arrows gin. Its whiskies are young and the releases change, so ask on the day what's open to taste.",
    ],
    provar: ["Holyrood single malt (current release)", "Height of Arrows gin"],
    visita: [
      "Tours run daily, from short introductions to longer whisky-focused tastings. It's an easy walk from the Royal Mile. Check what's running on the distillery's website before you go.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "kilchoman",
    nome: "Kilchoman",
    regiao: "Islay",
    local: "Rockside Farm, Isle of Islay",
    fundada: "2005",
    estilo: "Peaty, fresh and citrusy",
    site: "https://www.kilchomandistillery.com",
    descricao: "Visiting Kilchoman, Islay's farm distillery: barley grown and malted on site, the smoky whiskies to try, and tips for your visit near Machir Bay.",
    intro: "Kilchoman is Islay's farm distillery, on Rockside Farm near the island's west coast. It grows much of its own barley and malts it on site.",
    historia: [
      "Anthony Wills founded Kilchoman in 2005. It was the first new distillery on Islay for well over a century, since Bunnahabhain was built in the 1880s.",
    ],
    whisky: [
      "Kilchoman is peaty but fresh and bright, with citrus and vanilla. The 100% Islay range is made from barley grown, malted, distilled, matured and bottled on the farm.",
    ],
    provar: ["Kilchoman Machir Bay", "Kilchoman Sanaig", "Kilchoman 100% Islay"],
    visita: [
      "The visitor centre has a café and shop, and tours show the whole farm-to-bottle process. Machir Bay, one of Islay's finest beaches, is a few minutes away.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "kingsbarns",
    nome: "Kingsbarns",
    regiao: "Lowland",
    local: "Near St Andrews, Fife",
    fundada: "2014",
    dono: "The Wemyss family",
    estilo: "Light, fruity and fresh",
    site: "https://www.kingsbarnsdistillery.com",
    descricao: "Visiting Kingsbarns Distillery near St Andrews: a restored farm steading with its doocot, Fife-grown barley, the whiskies to try and visiting tips.",
    intro: "Kingsbarns sits in a restored farm steading on the coast of Fife, a short drive from St Andrews. Its old stone doocot, or dovecote, is the distillery's symbol.",
    historia: [
      "The idea came from a local golf caddie, Douglas Clement. The Wemyss family took the project on in 2013, and the distillery opened in November 2014.",
    ],
    whisky: [
      "Kingsbarns uses barley grown in Fife and makes a light, fruity Lowland style. Dream to Dram was its first core release.",
    ],
    provar: ["Kingsbarns Dream to Dram", "Kingsbarns Balcomie", "Kingsbarns Doocot"],
    visita: [
      "The visitor centre has a café and shop and is open all week, with tours through the day. Pre-booking is strongly recommended. Combine it with Eden Mill and St Andrews for a Fife day out.",
    ],
    artigo: "lowland-scotch-whisky",
  },
  {
    slug: "lagavulin",
    nome: "Lagavulin",
    regiao: "Islay",
    local: "Near Port Ellen, Isle of Islay",
    fundada: "1816",
    dono: "Diageo",
    estilo: "Deep peat smoke, rich and dry",
    site: "https://www.malts.com/en-gb/distilleries/lagavulin",
    descricao: "Visiting Lagavulin Distillery on Islay: the home of the famous 16 Year Old, its history by Dunyvaig Castle, the whiskies to try and visiting tips.",
    intro: "Lagavulin sits in a small bay on Islay's south coast, beside the ruins of Dunyvaig Castle. Its 16 Year Old is one of the most famous smoky whiskies in the world.",
    historia: [
      "John Johnston founded Lagavulin in 1816, though illicit stills were working in the bay long before.",
      "It became the Islay whisky in Diageo's Classic Malts range and celebrated its 200th birthday in 2016 with an 8 Year Old.",
    ],
    whisky: [
      "Lagavulin is rich, deep and dry, with heavy peat smoke, sea salt and dark fruit. Slow distillation and long maturation give it real depth.",
    ],
    provar: ["Lagavulin 16 Year Old", "Lagavulin 8 Year Old", "Lagavulin Distillers Edition"],
    visita: [
      "Tours are popular and the distillery is small, so book well ahead. Lagavulin sits between Laphroaig and Ardbeg on the coastal path. Check times on Diageo's Malts website.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "laphroaig",
    nome: "Laphroaig",
    regiao: "Islay",
    local: "Near Port Ellen, Isle of Islay",
    fundada: "1815",
    dono: "Suntory Global Spirits",
    estilo: "Intensely peaty, medicinal and salty",
    site: "https://www.laphroaig.com",
    descricao: "Visiting Laphroaig Distillery on Islay: Bessie Williamson's story, its own malting floors, the smoky whiskies to try and tips for your visit.",
    intro: "Laphroaig (say \"la-FROYG\") is the first of the three Kildalton distilleries as you leave Port Ellen. People tend to love or hate its bold, medicinal smoke.",
    historia: [
      "Brothers Alexander and Donald Johnston founded Laphroaig in 1815. In the 1950s Bessie Williamson took over the running of the distillery and later owned it, making her one of the first women to run a Scotch whisky distillery.",
      "Laphroaig still malts some of its own barley on traditional floors and dries it over Islay peat. It's now part of Suntory Global Spirits.",
    ],
    whisky: [
      "Expect intense peat smoke, iodine, seaweed and salt, with sweetness underneath. The 10 Year Old is the classic, and the Quarter Cask is matured in small casks for extra depth.",
    ],
    provar: ["Laphroaig 10 Year Old", "Laphroaig Quarter Cask", "Laphroaig Lore"],
    visita: [
      "Join the free Friends of Laphroaig before you go and you can claim your own square foot of Islay at the distillery. Book tours ahead, especially in summer and during Fèis Ìle.",
    ],
    artigo: "islay-whisky",
  },
  {
    slug: "springbank",
    nome: "Springbank",
    regiao: "Campbeltown",
    local: "Campbeltown, Kintyre",
    fundada: "1828",
    dono: "J. & A. Mitchell (family owned)",
    estilo: "Oily, fruity and gently smoky, with salt",
    site: "https://www.springbank.scot",
    descricao: "Visiting Springbank Distillery in Campbeltown: the family distillery that does every step on site, its Springbank, Longrow and Hazelburn whiskies and tips.",
    intro: "Springbank is a cult favourite among whisky lovers. It's family owned and does every step of whisky making on site, from malting the barley to filling the bottles.",
    historia: [
      "Springbank was licensed in 1828, and the Mitchell family have run it for almost all of its life. It's one of the oldest family-owned distilleries in Scotland.",
      "It survived the collapse of Campbeltown's whisky trade in the early twentieth century, when most of the town's distilleries closed.",
    ],
    whisky: [
      "Springbank makes three whiskies. Springbank itself is distilled two and a half times and lightly peated: oily, fruity and salty. Longrow is heavily peated, and Hazelburn is unpeated and triple distilled.",
    ],
    provar: ["Springbank 10 Year Old", "Longrow Peated", "Hazelburn"],
    visita: [
      "Springbank's tours are very popular and sell out early, so book as soon as you know your dates. Pair it with Glen Scotia for a full Campbeltown day.",
    ],
    artigo: "campbeltown-whisky",
  },
  // Highlands, in tour order: Oban and Ben Nevis on the way from Islay to Speyside,
  // then the rest of the Highlands on the way back south, plus the far north.
  {
    slug: "oban",
    nome: "Oban",
    regiao: "Highland",
    local: "Oban, Argyll",
    fundada: "1794",
    dono: "Diageo",
    estilo: "Coastal, with orange, honey and a little smoke",
    site: "https://www.malts.com/en-gb/distilleries/oban",
    descricao: "Visiting Oban Distillery, in the heart of the west coast's harbour town: its history since 1794, the whiskies to try and tips for your visit.",
    intro: "Oban Distillery sits right in the middle of the harbour town of Oban, under the cliffs and McCaig's Tower. For guests coming back from Islay, it's the first taste of the Highlands.",
    historia: [
      "Brothers John and Hugh Stevenson founded the distillery in 1794, and the town of Oban grew up around it. Hemmed in by the cliff behind and the town in front, it has never been able to grow much.",
      "It's one of the smallest distilleries owned by Diageo, with just two stills, and it was chosen as the West Highland whisky in the Classic Malts.",
    ],
    whisky: [
      "Oban sits between the Highlands and the islands in style: orange peel, honey, a salty coastal edge and a wisp of smoke.",
    ],
    provar: ["Oban 14 Year Old", "Oban Little Bay", "Oban Distillers Edition"],
    visita: [
      "Because the distillery is small, tours fill up quickly, especially in summer when the ferries are busy. Book ahead through Diageo's Malts website, and leave time for the walk up to McCaig's Tower for the view over the bay.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "ben-nevis",
    nome: "Ben Nevis",
    regiao: "Highland",
    local: "Fort William, Lochaber",
    fundada: "1825",
    dono: "Nikka (Asahi)",
    estilo: "Big and fruity, with a waxy, slightly smoky edge",
    site: "https://www.bennevisdistillery.com",
    descricao: "Visiting Ben Nevis Distillery in Fort William, at the foot of Britain's highest mountain: its history, the whiskies to try and tips for your visit.",
    intro: "Ben Nevis Distillery stands at the foot of Britain's highest mountain, on the edge of Fort William. It's a natural stop on the road from Oban through the Great Glen.",
    historia: [
      "\"Long John\" MacDonald founded the distillery in 1825, and the mountain still supplies its water.",
      "The Japanese whisky company Nikka, part of Asahi, has owned Ben Nevis since 1989.",
    ],
    whisky: [
      "Ben Nevis is a big, fruity Highland malt with a waxy texture and sometimes a hint of smoke. It's a favourite of whisky lovers who like a dram with plenty of character.",
    ],
    provar: ["Ben Nevis 10 Year Old"],
    visita: [
      "The visitor centre is in a converted warehouse, and tours finish with a tasting. Check times on the distillery's website, and pair the visit with a walk at the foot of the Ben.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "tomatin",
    nome: "Tomatin",
    regiao: "Highland",
    local: "Tomatin, near Inverness",
    fundada: "1897",
    dono: "Takara Shuzo",
    estilo: "Soft and fruity, with a peated side",
    site: "https://tomatin.com",
    descricao: "Visiting Tomatin Distillery near Inverness: once Scotland's biggest malt distillery, its soft Highland whisky, the bottles to try and visiting tips.",
    intro: "Tomatin sits in the hills just off the A9, south of Inverness. It's an easy stop on the drive between Speyside and the southern Highlands.",
    historia: [
      "Tomatin opened in 1897. In the 1970s it was the biggest malt whisky distillery in Scotland.",
      "In 1986 it became the first Scottish distillery bought by a Japanese company, and it's now owned by Takara Shuzo.",
    ],
    whisky: [
      "The house style is soft and fruity, with honey and vanilla. Tomatin also makes a peated whisky called Cù Bòcan, named after a legendary hellhound said to roam the village.",
    ],
    provar: ["Tomatin 12 Year Old", "Tomatin Legacy", "Cù Bòcan (peated)"],
    visita: [
      "Tomatin has a visitor centre with tours and tastings. Check times on the website before you go.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "dalwhinnie",
    nome: "Dalwhinnie",
    regiao: "Highland",
    local: "Dalwhinnie, Cairngorms",
    fundada: "1897",
    dono: "Diageo",
    estilo: "Gentle, honeyed and heathery",
    site: "https://www.malts.com/en-gb/distilleries/dalwhinnie",
    descricao: "Visiting Dalwhinnie Distillery, one of Scotland's highest, beside the A9 in the Cairngorms: its whisky and chocolate pairing, what to try and tips.",
    intro: "Dalwhinnie is one of the highest distilleries in Scotland, high on the moors beside the A9 in the Cairngorms National Park. Its white buildings and pagoda roofs are a welcome sight on a long drive.",
    historia: [
      "The distillery opened in 1897, right beside the Highland railway line.",
      "It's owned by Diageo and was chosen as the Highland whisky in the Classic Malts.",
    ],
    whisky: [
      "Dalwhinnie is gentle and honeyed, with heather and a touch of smoke. It's an easy-drinking Highland malt and a great one to share.",
    ],
    provar: ["Dalwhinnie 15 Year Old", "Dalwhinnie Winter's Gold", "Dalwhinnie Distillers Edition"],
    visita: [
      "Dalwhinnie is known for pairing its whiskies with handmade chocolates. Booking ahead is highly recommended. The distillery has a quiet season in early summer when production stops, so check what's running on Diageo's Malts website.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "blair-athol",
    nome: "Blair Athol",
    regiao: "Highland",
    local: "Pitlochry, Perthshire",
    fundada: "1798",
    dono: "Diageo",
    estilo: "Rich, nutty and fruity",
    site: "https://www.malts.com/en-gb/distilleries/blair-athol",
    descricao: "Visiting Blair Athol Distillery in Pitlochry, the home of Bell's: its history since 1798, the whisky to try and tips for a Perthshire visit.",
    intro: "Blair Athol sits on the edge of the Victorian holiday town of Pitlochry in Perthshire. It's known as the spiritual home of Bell's whisky.",
    historia: [
      "The distillery was founded in 1798 and went through quiet spells before Arthur Bell & Sons took it over in the 1930s. Its whisky has been at the heart of Bell's ever since.",
      "It's now owned by Diageo, and its visitor centre has welcomed guests since the late 1980s.",
    ],
    whisky: [
      "Most of Blair Athol's whisky goes into blends, so the single malt is rarer. Expect a rich, nutty and fruity dram, often with sherry cask character.",
    ],
    provar: ["Blair Athol 12 Year Old"],
    visita: [
      "Tours should be booked ahead through Diageo's Malts website. Pitlochry has plenty to see too, from the fish ladder at the dam to the theatre, so it's a good overnight stop.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "aberfeldy",
    nome: "Aberfeldy",
    regiao: "Highland",
    local: "Aberfeldy, Perthshire",
    fundada: "1898",
    dono: "John Dewar & Sons (Bacardi)",
    estilo: "Honeyed and smooth",
    site: "https://www.dewars.com/visit-us/",
    descricao: "Visiting Aberfeldy Distillery in Perthshire, the home of Dewar's: its history, the honeyed single malt to try and tips for your visit.",
    intro: "Aberfeldy is the home of Dewar's whisky, on the edge of the Perthshire town of the same name. Its visitor centre tells the story of the Dewar family as well as the distillery.",
    historia: [
      "John Dewar & Sons built Aberfeldy in the 1890s, and it opened in 1898 to supply the heart of their blends. The Pitilie burn, which runs beside it, provides its water.",
      "Dewar's has been owned by Bacardi since 1998.",
    ],
    whisky: [
      "Aberfeldy is often described as a honeyed single malt: smooth, sweet and fruity, with a little spice.",
    ],
    provar: ["Aberfeldy 12 Year Old", "Aberfeldy 16 Year Old"],
    visita: [
      "The visitor centre covers both the distillery and the Dewar's story, with a range of tours and tastings. Check times on the Dewar's website before you travel.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "glenturret",
    nome: "Glenturret",
    regiao: "Highland",
    local: "Crieff, Perthshire",
    fundada: "1763",
    dono: "Lalique Group",
    estilo: "Light, fruity and elegant",
    site: "https://www.theglenturret.com",
    descricao: "Visiting The Glenturret Distillery in Crieff, thought to be Scotland's oldest working distillery: its history, Towser the cat, the whisky and tips.",
    intro: "The Glenturret sits on the banks of the River Turret just outside Crieff. It's thought to be Scotland's oldest working distillery.",
    historia: [
      "Glenturret traces its history back to 1763, when illicit distillers worked in the glen. It was once the home of The Famous Grouse Experience.",
      "In 2019 it was bought by the Lalique Group, the French crystal company, and the distillery now has its own restaurant. It's also famous for Towser, a distillery cat said to have caught almost 29,000 mice in his lifetime.",
    ],
    whisky: [
      "Glenturret is a light, fruity Highland malt with a clean, elegant style.",
    ],
    provar: ["The Glenturret Triple Wood", "The Glenturret 12 Year Old"],
    visita: [
      "Glenturret is open all week, and booking ahead is recommended. Public tours aren't suitable for children under 12. Check times on the website, and book well ahead if you'd like to eat at the restaurant.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "deanston",
    nome: "Deanston",
    regiao: "Highland",
    local: "Doune, near Stirling",
    fundada: "1966",
    estilo: "Honeyed, malty and fruity",
    site: "https://deanstonmalt.com",
    descricao: "Visiting Deanston Distillery near Doune, a whisky distillery inside an 18th-century cotton mill: its history, the whiskies to try and visiting tips.",
    intro: "Deanston makes whisky inside a former cotton mill on the River Teith, near the village of Doune and a short drive from Stirling.",
    historia: [
      "The mill was built in 1785 and spun cotton for nearly two centuries. In 1966 it was turned into a distillery, and its old weaving shed became a vast warehouse.",
      "The river that once powered the mill still powers the distillery, which makes its own electricity from the Teith.",
    ],
    whisky: [
      "Deanston is honeyed, malty and fruity, and much of the range is bottled without chill filtering.",
    ],
    provar: ["Deanston 12 Year Old", "Deanston Virgin Oak"],
    visita: [
      "The visitor centre has a café and shop, and you don't need to book to drop in. Tours are best booked ahead. Doune Castle is just up the road, so it makes a good half day out.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "glengoyne",
    nome: "Glengoyne",
    regiao: "Highland",
    local: "Dumgoyne, near Glasgow",
    fundada: "1833",
    dono: "Ian Macleod Distillers",
    estilo: "Unpeated, fruity and smooth",
    site: "https://www.glengoyne.com",
    descricao: "Visiting Glengoyne Distillery near Glasgow, where the whisky is made in the Highlands and matured in the Lowlands: its story, what to try and tips.",
    intro: "Glengoyne sits under Dumgoyne hill, under an hour from Glasgow, right on the line between the Highlands and the Lowlands. The whisky is made on the Highland side of the road and matured in warehouses on the Lowland side.",
    historia: [
      "The distillery was licensed in 1833. It has been owned by the family company Ian Macleod Distillers since 2003.",
    ],
    whisky: [
      "Glengoyne uses barley dried by air rather than peat smoke, and distils slowly. The result is a smooth, fruity, unpeated malt with no smoke at all.",
    ],
    provar: ["Glengoyne 10 Year Old", "Glengoyne 12 Year Old", "Glengoyne 18 Year Old"],
    visita: [
      "Glengoyne is one of the easiest Highland distilleries to reach from Glasgow, so it's a good last stop before dropping off in the city. Book tours ahead on the website.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "glenmorangie",
    nome: "Glenmorangie",
    regiao: "Highland",
    local: "Tain, Ross-shire",
    fundada: "1843",
    dono: "Moët Hennessy (LVMH)",
    estilo: "Light, floral and fruity",
    site: "https://www.glenmorangie.com",
    descricao: "Visiting Glenmorangie Distillery in Tain, home of the tallest stills in Scotland: its history, the cask-finished whiskies to try and visiting tips.",
    intro: "Glenmorangie sits on the shore of the Dornoch Firth at Tain, north of Inverness. It's famous for having the tallest stills in Scotland.",
    historia: [
      "William Matheson founded Glenmorangie in 1843 on the site of an old brewery. The distillery has been part of Moët Hennessy, the drinks arm of LVMH, since 2004.",
    ],
    whisky: [
      "Its very tall stills let only the lightest vapours through, giving a delicate, floral and fruity spirit. Glenmorangie was a pioneer of finishing whisky in different casks, from sherry to port and Sauternes.",
    ],
    provar: ["Glenmorangie The Original (10 Year Old)", "Glenmorangie Lasanta", "Glenmorangie Quinta Ruban"],
    visita: [
      "Tours and tastings are best booked ahead on the website. It's worth combining with Clynelish further up the coast if you're exploring the far north.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
  {
    slug: "clynelish",
    nome: "Clynelish",
    regiao: "Highland",
    local: "Brora, Sutherland",
    fundada: "1819",
    dono: "Diageo",
    estilo: "Waxy, fruity and coastal",
    site: "https://www.malts.com/en-gb/distilleries/clynelish",
    descricao: "Visiting Clynelish Distillery in Brora, the Highland home of Johnnie Walker: its waxy whisky, its sister Brora distillery and tips for your visit.",
    intro: "Clynelish sits above the village of Brora on Scotland's north-east coast. It's the Highland home of Johnnie Walker, and its whisky has a famous waxy character.",
    historia: [
      "The first Clynelish distillery was built in 1819. A new distillery was built next door in 1967, and the old one was renamed Brora. Brora closed in 1983 and reopened in 2021.",
      "Diageo reopened Clynelish in 2020 with a new visitor experience as the Highland home of Johnnie Walker.",
    ],
    whisky: [
      "Clynelish is waxy and fruity, with honey, citrus and a coastal saltiness. Whisky lovers seek it out for that unusual texture.",
    ],
    provar: ["Clynelish 14 Year Old", "Clynelish Distillers Edition"],
    visita: [
      "It's a long drive north, so plan it as part of a trip up the coast with Glenmorangie. Book tours ahead on Diageo's Malts website.",
    ],
    artigo: "highland-whisky",
    foto: false,
  },
]

export function guia(slug: string): Guia | undefined {
  return GUIAS.find((g) => g.slug === slug)
}
