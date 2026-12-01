// Tutorijali. Prečice: [[Mac|Windows]] — app prikaže onu za odabrani sustav.
// **tekst** = podebljano (nazivi izbornika i panela).
window.TUTORIALS = [
  // ───────────── PREMIERE PRO ─────────────
  {
    id: "pr-projekt", app: "pr", level: 1,
    title: "Novi projekt i uvoz snimki",
    intro: "Prvi korak: projekt na pravom mjestu i uredno uvezene snimke.",
    steps: [
      "Napravi mapu za projekt na disku (npr. Projekti/Rođendan) i u nju podmape **Snimke**, **Glazba**, **Export**. Snimke kopiraj s kartice u Snimke prije uvoza.",
      "Otvori Premiere i klikni **New Project**. Upiši ime i odaberi lokaciju (onu mapu).",
      "U zaslonu **Import** lijevo pronađi mapu Snimke, označi klipove i klikni **Create**. Premiere odmah napravi i sekvencu.",
      "Kasnije uvoziš dodatne datoteke s [[Cmd+I|Ctrl+I]] ili ih jednostavno odvučeš u panel **Project**.",
      "U panelu **Project** napravi mape (bins) desnim klikom > **New Bin**: Video, Audio, Grafika."
    ],
    tip: "Nikad ne briši ni ne premještaj snimke nakon uvoza — Premiere ih ne kopira, nego samo pokazuje na njih. Ako se klip pojavi crven s natpisom Media Offline, desni klik > **Link Media** i pronađi datoteku."
  },
  {
    id: "pr-sekvenca", app: "pr", level: 1,
    title: "Sekvenca i timeline",
    intro: "Sekvenca je tvoja montaža — na timelineu slažeš klipove redom.",
    steps: [
      "Najlakše: desni klik na klip u panelu **Project** > **New Sequence From Clip**. Sekvenca dobije točne postavke te snimke (rezolucija, fps).",
      "Za vertikalni video (Reels/TikTok): **Sequence > Sequence Settings**, Frame Size 1080 × 1920. Ili desni klik na sekvencu > **Auto Reframe Sequence** i odaberi 9:16.",
      "Klipove vuci iz panela **Project** na timeline. Gornji tragovi (V1, V2…) su slika, donji (A1, A2…) zvuk. Što je više, to je ispred.",
      "Zumiranje timelinea: `+` i `-`, ili `\\` da vidiš cijelu montažu.",
      "Razmaknica pokreće i zaustavlja reprodukciju. `J` `K` `L` = unatrag / stop / naprijed (pritisni više puta za brže)."
    ],
    tip: "Pazi na postavku fps: ako snimaš u 25 fps, sekvenca neka bude 25 fps. Miješanje brojki uzrokuje trzanje."
  },
  {
    id: "pr-rezanje", app: "pr", level: 1,
    title: "Rezanje i skraćivanje klipova",
    intro: "Osnovni alati montaže: rez, brisanje praznine, skraćivanje.",
    steps: [
      "Postavi glavu za reprodukciju (plavu liniju) gdje želiš rez i pritisni [[Cmd+K|Ctrl+K]] — reže klip na označenim tragovima. Alternativa je alat **Razor** (`C`), klik na klip.",
      "Vrati se na strelicu (**Selection Tool**, `V`), klikni dio koji ne želiš i pritisni [[Shift+Delete|Shift+Delete]] (Ripple Delete) — dio nestane, a ostatak se pomakne i zatvori prazninu.",
      "Brzo skraćivanje: stani na mjesto i pritisni `Q` (odreži sve od početka klipa do glave) ili `W` (od glave do kraja klipa). Praznina se sama zatvara.",
      "Ručno skraćivanje: primi rub klipa mišem i vuci. Za ripple verziju koristi alat **Ripple Edit** (`B`).",
      "Pogriješio si? [[Cmd+Z|Ctrl+Z]]."
    ],
    tip: "Uključi **Snap** (`S`, ikona magneta gore lijevo na timelineu) da se klipovi lijepe jedan uz drugi bez rupa od jednog framea."
  },
  {
    id: "pr-zvuk", app: "pr", level: 1,
    title: "Zvuk: glasnoća, glazba i čišćenje govora",
    intro: "Loš zvuk upropasti i dobar video. Ovo su osnove.",
    steps: [
      "Glasnoća klipa: označi klip i otvori **Effect Controls** > **Volume > Level**, ili desni klik > **Audio Gain** za cijeli klip.",
      "Govor bi u prosjeku trebao biti oko −12 do −6 dB na mjeraču (**Audio Meters** desno od timelinea), nikad ne smije dirati 0 (crveno).",
      "Čišćenje govora (Premiere 27): označi klip na timelineu, otvori panel **Properties** i pod **Audio** odaberi **Enhance Audio**. Možeš i desnim klikom na klip ili iz izbornika **Clip**.",
      "Kad Premiere analizira klip, podesi kontrole za govor: **Volume** (glasnoća samog govora) i **Enhancement** (koliko se govor čisti; 0 % = izvorni zvuk). Enhance Audio razdvaja govor, glazbu, ambijent i efekte na zasebne tragove.",
      "Model **Enhance Speech V1** radi lokalno i ne troši generativne kredite; V2 je napredniji, ali troši kredite. Model biraš u **Preferences** ili za pojedini klip u **Properties**.",
      "Da se glazba sama utiša dok netko govori: u **Window > Essential Sound** označi glazbu kao **Music** i uključi **Ducking**, zatim klikni **Generate Keyframes**.",
      "Za blagi ulaz/izlaz glazbe: desni klik na početak/kraj audio klipa > **Apply Default Transitions** (Constant Power)."
    ],
    tip: "Glazbu za objave na društvenim mrežama uzimaj iz izvora s licencom, inače Instagram ili YouTube mogu utišati video."
  },
  {
    id: "pr-tekst", app: "pr", level: 2,
    title: "Tekst, naslovi i automatski titlovi",
    intro: "Naslov na videu i titlovi iz govora.",
    steps: [
      "Naslov: alat **Type** (`T`), klikni na sliku u **Program Monitoru** i piši. Na timelineu se pojavi grafički klip.",
      "Izgled teksta (font, veličina, boja, sjena, obrub) mijenjaš u panelu **Properties** — klikni tekst na timelineu i kontrole se pojave. Panel Essential Graphics više ne postoji; gotovi predlošci su u panelu **Graphics Templates**.",
      "Automatski titlovi: **Window > Text**, kartica **Transcript**, klikni **Transcribe**, odaberi jezik i pokreni. Napomena: hrvatski zasad nije na popisu jezika — za engleski i druge podržane jezike radi odlično, a za hrvatske titlove ih treba ručno upisati ili uvesti gotovu .srt datoteku (**File > Import**).",
      "Kad je transkript gotov, klikni **Create Captions**. Titlovi se pojave na zasebnom tragu iznad videa.",
      "Ispravi greške u panelu **Text** ili dvoklikom na titl. Stil svih titlova odjednom: označi jedan titl i u **Properties** spremi stil kao **Track Style** — primijenit će se na cijeli trag titlova."
    ],
    tip: "Za Reels titlove drži u srednjoj trećini ekrana — dno i desnu stranu prekriva sučelje aplikacije."
  },
  {
    id: "pr-prijelazi", app: "pr", level: 2,
    title: "Prijelazi i efekti",
    intro: "Manje je više — dobar rez je najčešće bolji od efekta.",
    steps: [
      "Otvori **Window > Effects**. Prijelazi su u **Video Transitions**, efekti u **Video Effects**.",
      "Najčešće korišten prijelaz je **Cross Dissolve** (pretapanje). Odvuci ga na spoj dvaju klipova.",
      "Brzo: označi spoj i pritisni [[Cmd+D|Ctrl+D]] za default video prijelaz, [[Cmd+Shift+D|Ctrl+Shift+D]] za audio.",
      "Duljinu prijelaza mijenjaš povlačenjem njegova ruba na timelineu.",
      "Efekt (npr. **Gaussian Blur**) odvuci na klip, a postavke podesi u **Effect Controls**. Ikona štoperice tamo uključuje keyframeove za animaciju."
    ],
    tip: "Ako prijelaz ne može stati, klipovima nedostaje 'višak' snimke iza mjesta reza (handles). Malo ih skrati pa probaj ponovno."
  },
  {
    id: "pr-boja", app: "pr", level: 2,
    title: "Boja: Color Mode (Premiere 27)",
    intro: "Od verzije 27.0 boja se radi u novom Color Modeu. Stari Lumetri Color panel više ne postoji.",
    steps: [
      "Gore lijevo, pored **Edit**, klikni karticu **Color**. Otvara se Color Mode: **Clip Grid** (svi klipovi sekvence), **Color Controls** (kontrole), **Color Monitor** (slika) i **Color Management**.",
      "Prije bilo kakve korekcije provjeri postavke boja sekvence u **Color Management**. Ako ih promijeniš kasnije, klipovi mogu promijeniti izgled. LOG snimke (sive i isprane) pretvara u normalne boje upravo Color Management.",
      "U **Clip Grid** klikni klip i odaberi operaciju **Adjust 1**.",
      "Za brz početak klikni **Auto Color** dolje lijevo u kontrolama — postavi ekspoziciju i balans bijele. Desni klik na njega nudi samo **Auto Exposure** ili **Auto White Balance**.",
      "Ručno, ovim redom: **Contrast** (vuci gore/dolje; lijevo/desno pomiče pivot) → **Exposure** (gore/dolje svjetlina; lijevo/desno **Black**, dubina sjena) → **Temperature** (gore/dolje toplije/hladnije; lijevo/desno Tint) → **Saturation**.",
      "Samo svijetli ili samo tamni dijelovi: gumbi zona (**Highlights**, **Shadows**). Gumb **Global** vraća na cijelu sliku.",
      "Pojedina boja (npr. plavlje nebo): odaberi **color swatch** te boje ili je uzmi pipetom, pa pomakni **Saturation**, **Hue** ili **Lum Shift**.",
      "Isti izgled na više klipova: u **Clip Grid** označi klipove i kopiraj/zalijepi operacije boje, ili klipove stavi u grupu.",
      "Stilski 'look' dodaješ operacijom **Style** (Film Color, Vignette…), a LUT operacijom **LUT**. Natrag na montažu: kartica **Edit**."
    ],
    tip: "Dok vučeš kontrolu pojavi se HUD s pomoćnim prikazom — drži `H` da ga privremeno sakriješ. Stari projekti s Lumetrijem i dalje rade (Lumetri efekt je u Effect Controls), ali za nove projekte koristi samo Color Mode."
  },
  {
    id: "pr-brzina", app: "pr", level: 2,
    title: "Usporeno i ubrzano (brzina klipa)",
    intro: "Slow motion i timelapse efekt.",
    steps: [
      "Desni klik na klip > **Speed/Duration** ([[Cmd+R|Ctrl+R]]). Upiši postotak: 50 % je dvostruko sporije, 200 % dvostruko brže.",
      "Za glatki slow motion snimka mora biti snimljena s više fps (npr. 50 ili 100 fps), a sekvenca 25 fps. Najčišće: desni klik na klip u panelu Project > **Modify > Interpret Footage** i upiši 25 fps — klip se tada prirodno uspori.",
      "Ako snimka nema dovoljno fps, u **Speed/Duration** pod **Time Interpolation** probaj **Optical Flow** (izračunava međuframeove; dobro za jednostavne pokrete).",
      "Postupno ubrzanje/usporenje (speed ramp): desni klik na ikonu **fx** na klipu > **Time Remapping > Speed**, pa na gumenoj liniji klipa dodaj točke ([[Cmd+klik|Ctrl+klik]]) i vuci dio linije gore/dolje."
    ],
    tip: "Uz **Speed/Duration** uključi **Ripple Edit, Shifting Trailing Clips** da usporeni klip ne prekrije sljedeći."
  },
  {
    id: "pr-export", app: "pr", level: 1,
    title: "Export za Instagram, YouTube i mobitel",
    intro: "Kako dobiti datoteku koja dobro izgleda nakon objave.",
    steps: [
      "Označi sekvencu i otvori karticu **Export** gore (ili [[Cmd+M|Ctrl+M]]).",
      "Format: **H.264**. Za većinu potreba odaberi preset **Match Source – High Bitrate**.",
      "Instagram Reels: 1080 × 1920, 25 ili 30 fps (isto kao snimka), bitrate oko 10–16 Mbps. YouTube 1080p: oko 16 Mbps; 4K: 40–50 Mbps.",
      "Pod **Output** provjeri da je slika ispunjena (bez crnih rubova) i ime/lokaciju datoteke (mapa Export).",
      "Klikni **Export**. Za više exporta odjednom klikni **Send to Media Encoder** — možeš nastaviti raditi dok se izvozi."
    ],
    tip: "Duljina na desnoj strani pokazuje procijenjenu veličinu datoteke — ako je ogromna, bitrate je previsok za tu svrhu."
  },
  {
    id: "pr-precice", app: "pr", level: 1,
    title: "Najvažnije prečice",
    intro: "Ovih desetak prečica ubrzava rad više od bilo čega drugog.",
    steps: [
      "Razmaknica — play/stop. `J` `K` `L` — unatrag / stop / naprijed.",
      "`V` strelica · `C` razor · `B` ripple edit · `T` tekst · `S` snap.",
      "[[Cmd+K|Ctrl+K]] rez na mjestu glave · `Q` / `W` odreži do početka / kraja.",
      "[[Shift+Delete|Shift+Delete]] ripple delete · [[Cmd+Z|Ctrl+Z]] poništi.",
      "`I` / `O` — označi ulaz i izlaz (u Source Monitoru za dio klipa, na timelineu za dio exporta).",
      "`+` / `-` zum timelinea · `\\` cijela montaža · [[Cmd+M|Ctrl+M]] export.",
      "Sve prečice i mijenjanje: [[Premiere Pro > Keyboard Shortcuts (Cmd+Opt+K)|Edit > Keyboard Shortcuts (Ctrl+Alt+K)]]."
    ],
    tip: "Na hrvatskoj tipkovnici neke prečice (npr. \\ ili +) mogu biti na drugim tipkama — ako ne rade, potraži ih ili promijeni u Keyboard Shortcuts."
  },

  // ───────────── LIGHTROOM ─────────────
  {
    id: "lr-uvoz", app: "lr", level: 1,
    title: "Uvoz fotografija i katalog",
    intro: "Lightroom Classic radi s katalogom: popisom fotografija i svih izmjena.",
    steps: [
      "Klikni **Import** dolje lijevo u modulu **Library**.",
      "Lijevo odaberi izvor (karticu ili mapu). Gore u sredini odaberi **Copy** (kopira s kartice na disk) ili **Add** (fotografije su već na disku).",
      "Desno pod **Destination** odaberi gdje se kopiraju, npr. Fotografije > 2026 > po datumu (**Organize: By date**).",
      "Pod **File Handling > Build Previews** odaberi **Standard**, a ako ćeš puno obrađivati, uključi **Build Smart Previews**.",
      "Klikni **Import**. Fotografije se pojave u mreži (**Grid**, tipka `G`)."
    ],
    tip: "Lightroom nikad ne mijenja originalnu fotografiju — izmjene su upute u katalogu. Zato redovito napravi backup kataloga (Lightroom to nudi pri zatvaranju).",
    cloud: "U Lightroomu (cloud) klikni ikonu **+** gore lijevo, odaberi fotografije i **Add**. Nema kataloga na disku — fotografije se sinkroniziraju u oblak."
  },
  {
    id: "lr-odabir", app: "lr", level: 1,
    title: "Odabir najboljih: zastavice i zvjezdice",
    intro: "Prije obrade odaberi koje fotografije uopće vrijedi obrađivati.",
    steps: [
      "U **Library** dvoklikni prvu fotografiju (veliki prikaz, `E`).",
      "Strelicama listaj. `P` = dobra (pick zastavica), `X` = za brisanje (reject), `U` = makni oznaku.",
      "Zvjezdice `1`–`5` za ocjenu, `0` miče ocjenu. Uključi **Caps Lock** pa Lightroom nakon oznake sam prijeđe na sljedeću fotografiju.",
      "Prikaži samo odabrane: na traci **Library Filter** gore (ako je nema, `\\`) odaberi **Attribute** i klikni bijelu zastavicu.",
      "Odbijene obriši: **Photo > Delete Rejected Photos** ([[Cmd+Delete|Ctrl+Backspace]])."
    ],
    tip: "Usporedba dviju sličnih fotografija: označi obje i pritisni `C` (Compare) ili `N` (Survey) za više njih.",
    cloud: "U Lightroomu (cloud) zastavice i zvjezdice rade jednako (`P`, `X`, `1`–`5`), a filtriranje je u ikoni filtera iznad mreže."
  },
  {
    id: "lr-osnove", app: "lr", level: 1,
    title: "Osnovna obrada: svjetlo i boja",
    intro: "Panel Basic (u novijim verzijama Light i Color) rješava 80 % posla.",
    steps: [
      "Prijeđi u **Develop** (`D`).",
      "**Profile**: za RAW fotografije probaj **Adobe Color** ili **Adobe Landscape/Portrait** kao početnu točku.",
      "**White Balance**: pipeta (`W`) i klik na nešto neutralno sivo/bijelo, zatim fino s **Temp** i **Tint**.",
      "**Exposure** za ukupnu svjetlinu, **Contrast** za kontrast. **Highlights** dolje vraća detalje u nebu, **Shadows** gore otvara tamne dijelove.",
      "**Whites** i **Blacks**: drži `Alt`/`Option` dok vučeš klizač — vidiš gdje počinje 'izgorjelo' ili potpuno crno.",
      "**Texture** i **Clarity** dodaju oštrinu i dubinu (malo, do +20), **Vibrance** pojačava boje nježnije od **Saturation**.",
      "Prije/poslije: `\\`. Vraćanje klizača na nulu: dvoklik na naziv klizača."
    ],
    tip: "Probaj gumb **Auto** kao polaznu točku pa ga korigiraj — često daje dobar smjer.",
    cloud: "U Lightroomu (cloud) klikni **Edit** (`E`): isti klizači su u odjeljcima **Light** i **Color**."
  },
  {
    id: "lr-crop", app: "lr", level: 1,
    title: "Izrez (crop) i ravnanje horizonta",
    intro: "Bolja kompozicija i ravan horizont.",
    steps: [
      "U **Develop** pritisni `R` za alat **Crop**.",
      "Pod **Aspect** odaberi omjer: 4 × 5 za Instagram objavu, 9 × 16 za Story, Original za izvorni.",
      "Ravnanje: odaberi alat **Angle** (ravnalo) i povuci liniju po horizontu ili klikni **Auto**.",
      "Okvir pomičeš mišem unutar njega, a kutove vučeš za veličinu. `X` okreće okvir iz uspravnog u položeni.",
      "`O` mijenja pomoćnu mrežu (trećine, zlatni rez…). **Enter** potvrđuje."
    ],
    tip: "Ako su zgrade nakošene, u panelu **Transform** probaj **Upright: Auto**.",
    cloud: "U Lightroomu (cloud) alat **Crop** je ikona s okvirom u desnom stupcu (`C`)."
  },
  {
    id: "lr-maske", app: "lr", level: 2,
    title: "Maske: obrada samo dijela fotografije",
    intro: "Posvijetli lice, potamni nebo — samo tamo gdje treba.",
    steps: [
      "U **Develop** klikni ikonu **Masking** (krug s točkastim rubom) ili `Shift+W`.",
      "**Select Subject** — Lightroom sam označi glavnu osobu/predmet. **Select Sky** — označi nebo.",
      "**People** — pronađe osobe i nudi zasebno lice, kožu, oči, kosu, usne.",
      "Ručno: **Brush** (kist), **Linear Gradient** (npr. za tamnije nebo odozgo), **Radial Gradient** (krug, npr. oko lica).",
      "Kad je maska napravljena, desno se pojave klizači samo za taj dio (Exposure, Clarity, Saturation…).",
      "Masku popravljaš s **Add** i **Subtract** u panelu maski (npr. oduzmi kist s dijela koji je ušao u masku)."
    ],
    tip: "Za portret: maska lica, Exposure +0.2, Texture −10 do −20 za nježniju kožu. Malo je bolje od previše.",
    cloud: "U Lightroomu (cloud) maske su ikona **Masking** u desnom stupcu, s istim opcijama."
  },
  {
    id: "lr-uklanjanje", app: "lr", level: 2,
    title: "Uklanjanje smetnji (mrlje, ljudi, žice)",
    intro: "Makni prašinu sa senzora ili predmet koji ne pripada fotografiji.",
    steps: [
      "U **Develop** odaberi alat **Remove** (ikona flastera, `Q`).",
      "Za male stvari (mrlje, prištić) odaberi **Heal** ili **Content-Aware Remove** i klikni na mjesto.",
      "Za veće predmete (osoba u pozadini, kanta za smeće) uključi **Use Generative AI** i oboji cijeli predmet kistom. Ponudit će nekoliko varijanti — strelicama biraš najbolju.",
      "Prašina na senzoru: uključi **Visualize Spots** na alatnoj traci ispod slike — mrlje postaju vidljive.",
      "Krug kojim si nešto uklonio možeš kasnije pomaknuti ili obrisati (označi ga i `Delete`)."
    ],
    tip: "Generativno uklanjanje treba internetsku vezu i troši Adobe generativne kredite.",
    cloud: "U Lightroomu (cloud) je to ikona **Remove** u desnom stupcu; opcije su iste."
  },
  {
    id: "lr-sum", app: "lr", level: 2,
    title: "Šum i oštrina (Denoise)",
    intro: "Noćne i fotografije s visokim ISO-om bez zrnatosti.",
    steps: [
      "U **Develop** otvori panel **Detail**.",
      "Za RAW fotografije klikni **Denoise** — Lightroom AI-jem napravi novu, očišćenu DNG datoteku. Klizačem odaberi jačinu (oko 50 je dobar start).",
      "Za blaže slučajeve ili JPEG koristi ručni **Noise Reduction: Luminance** (oko 20–40).",
      "**Sharpening**: Amount 40–70, a drži `Alt`/`Option` dok vučeš **Masking** — izoštravaju se samo rubovi, ne glatke površine (koža, nebo).",
      "Provjeravaj na zumu 100 % (klik na fotografiju ili `Z`)."
    ],
    tip: "Denoise radi prije ostale obrade — rezultat je zasebna datoteka pored originala.",
    cloud: "U Lightroomu (cloud) su opcije u odjeljku **Detail** i **Denoise** u panelu Edit."
  },
  {
    id: "lr-preseti", app: "lr", level: 2,
    title: "Preseti i kopiranje obrade na više fotografija",
    intro: "Obradi jednu, primijeni na cijelu seriju.",
    steps: [
      "Obradi jednu fotografiju kako želiš.",
      "Spremi kao preset: u **Develop** lijevo u panelu **Presets** klikni **+** > **Create Preset**, daj ime i odaberi što uključuje.",
      "Primjena: označi druge fotografije u filmstripu dolje i klikni preset.",
      "Brže za seriju iz iste situacije: obrađena fotografija prva, zatim [[Cmd+klik|Ctrl+klik]] ostale, pa gumb **Sync…** dolje desno i odaberi postavke (bez Crop i Masking ako se kadrovi razlikuju).",
      "Kopiraj/zalijepi postavke: [[Cmd+Shift+C|Ctrl+Shift+C]] i [[Cmd+Shift+V|Ctrl+Shift+V]]."
    ],
    tip: "Uključi **Auto Sync** (prekidač na gumbu Sync) i svaka promjena se odmah primjenjuje na sve označene fotografije.",
    cloud: "U Lightroomu (cloud) desni klik na fotografiju > **Copy Edit Settings**, pa na ostalima **Paste Edit Settings**."
  },
  {
    id: "lr-export", app: "lr", level: 1,
    title: "Export za Instagram, ispis i slanje",
    intro: "Prave postavke za svaku namjenu.",
    steps: [
      "Označi fotografije i pritisni [[Cmd+Shift+E|Ctrl+Shift+E]] (**File > Export**).",
      "**Export Location**: odaberi mapu. **File Naming**: npr. ime + redni broj.",
      "Instagram: JPEG, kvaliteta 85–90, **Resize to Fit: Long Edge 2160 px** (ili Width 1080 za starije postavke), sRGB, **Output Sharpening: Screen, Standard**.",
      "Ispis: JPEG kvaliteta 100 ili TIFF, bez smanjivanja, 300 ppi, **Output Sharpening: Matte/Glossy** prema papiru.",
      "Česte postavke spremi: lijevo u Export prozoru **Add** (spremi kao preset), npr. 'Instagram'.",
      "Klikni **Export**."
    ],
    tip: "Za Instagram objavu omjer 4:5 (uspravno) zauzima najviše mjesta u feedu.",
    cloud: "U Lightroomu (cloud) ikona za dijeljenje gore desno > **Export…**, pa odaberi JPG, veličinu i kvalitetu."
  },
  {
    id: "lr-precice", app: "lr", level: 1,
    title: "Najvažnije prečice (Classic)",
    intro: "Mali skup prečica za brz rad.",
    steps: [
      "`G` mreža · `E` velika fotografija · `D` Develop · `C` usporedba · `F` cijeli zaslon.",
      "`P` / `X` / `U` zastavice · `1`–`5` zvjezdice · `6`–`9` boje.",
      "`R` crop · `Q` remove · [[Shift+W|Shift+W]] maske · `W` pipeta za balans bijele.",
      "`\\` prije/poslije · `Z` zum 100 % · `Tab` sakrij bočne panele.",
      "[[Cmd+Z|Ctrl+Z]] poništi · [[Cmd+Shift+E|Ctrl+Shift+E]] export.",
      "Popis svih prečica u svakom modulu: [[Cmd+/|Ctrl+/]]."
    ],
    tip: "Povijest svih izmjena je u panelu **History** lijevo u Developu — klikom se vratiš na bilo koji korak."
  }
];
