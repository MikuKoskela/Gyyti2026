import type { Lang } from "@/lib/i18n";
import { useEffect, useRef } from "react";

interface ServiceDisclosure {
  name: string;
  when: string;
  data: string;
  storage: string;
}

interface NoticeCopy {
  title: string;
  closeLabel: string;
  updated: string;
  intro: string;
  controllerHeading: string;
  controller: string;
  contact: string;
  scopeHeading: string;
  scope: string;
  purposesHeading: string;
  purposes: string[];
  servicesHeading: string;
  servicesIntro: string;
  services: ServiceDisclosure[];
  storageHeading: string;
  storageIntro: string;
  storageItems: string[];
  retentionHeading: string;
  retention: string[];
  transferHeading: string;
  transfers: string;
  rightsHeading: string;
  rights: string;
  rightsList: string[];
  complaint: string;
}

const notice: Record<Lang, NoticeCopy> = {
  fi: {
    title: "Tietosuoja- ja evästekäytännöt",
    closeLabel: "Sulje",
    updated: "Päivitetty 15.11.2026",
    intro:
      "Tämä ilmoitus koskee gyyti.com-verkkosivua, sen yhteydenottolomaketta ja sivun kyytihakua. Gyyti-mobiilisovelluksen tietosuojailmoituksen mukaan sovellus ei kerää tietoja käyttäjän palvelun käytöstä tai teknisestä ympäristöstä. Tämä sovellusta koskeva tieto ei kuvaa verkkosivun ylläpitäjien, lomakepalvelun tai muiden ulkopuolisten palvelujen käsittelyä.",
    controllerHeading: "Rekisterinpitäjä",
    controller:
      "Tuukka Uusitalo, yksityishenkilö. Gyytiä ei tällä hetkellä harjoiteta yhtiön kautta.",
    contact: "Tietosuoja-asioissa voit ottaa yhteyttä:",
    scopeHeading: "Mitä käsittelemme ja miksi",
    scope:
      "Käsittelemme vain verkkosivun toiminnan, käyttäjän pyytämien toimintojen ja yhteydenottoihin vastaamisen kannalta tarpeellisia tietoja. Sivustolla ei ole käytössä analytiikka- tai mainospikseleitä tämän ilmoituksen laatimishetkellä.",
    purposesHeading: "Käsittelyn tarkoitukset ja perusteet",
    purposes: [
      "Sivun näyttäminen, toimivuus ja tietoturva. Palvelinpyyntöihin liittyviä teknisiä tietoja käsitellään palvelun toimittamiseksi ja turvallisuuden varmistamiseksi. Oikeusperusteena on oikeutettu etu ylläpitää toimivaa ja turvallista verkkosivua.",
      "Kieli- ja teemavalinta. Kun vaihdat kieltä tai väriteemaa, valinta tallennetaan selaimeesi, jotta asetus voidaan muistaa. Tallennus liittyy käyttäjän itse pyytämään ominaisuuteen.",
      "Yhteydenotto. Tally-lomakkeeseen kirjoittamiasi tietoja käytetään viestiisi vastaamiseen ja asian hoitamiseen. Oikeusperusteena on oikeutettu etu vastata yhteydenottoihin tai tilanteen mukaan ennen sopimusta pyytämiesi toimien toteuttaminen.",
      "Kyytihaku. Kun avaat verkkosivun kyytihakun, selaimesi pyytää avoimia kyytitietoja Gyyti API:lta. Hakuun kirjoittamasi lähtö- ja määränpääsuodattimet käsitellään selaimessa eikä niitä lähetetä tässä API-pyynnössä.",
    ],
    servicesHeading: "Ulkopuoliset palvelut ja tiedot",
    servicesIntro:
      "Ulkopuolinen palvelu saa ainakin yhteyden muodostamiseen tarvittavan IP-osoitteen ja teknisiä pyyntötietoja. Upotetun lomakkeen ja selaimen tarkat tallennukset voivat muuttua palveluntarjoajan toteutuksen mukana.",
    services: [
      {
        name: "GitHub Pages (sivuston hosting)",
        when: "Sivua ja sen tiedostoja haettaessa.",
        data: "GitHub kertoo kirjaavansa sivustokävijän IP-osoitteen turvallisuussyistä. Pyyntö välittää myös pyydetyn osoitteen ja tavallisia selaimen teknisiä tietoja.",
        storage:
          "Sivuston koodi ei aseta GitHub-evästettä. GitHubin palvelinlokien säilytys määräytyy GitHubin käytäntöjen mukaan.",
      },
      {
        name: "Google Fonts (fonts.googleapis.com ja fonts.gstatic.com)",
        when: "Sivun latautuessa fonttien hakemiseksi.",
        data: "Googlelle lähtee fonttityylipyyntö ja fonttitiedostojen pyyntö sekä niiden tekniset yhteystiedot, kuten IP-osoite.",
        storage:
          "Sivuston koodi ei aseta Google Fonts -evästettä eikä käytä Google Analyticsia tai Google-mainospikseleitä.",
      },
      {
        name: "Tally (yhteydenottolomake)",
        when: "Tallyn upotusskripti ladataan sivulla; itse lomake on laiskasti ladattava.",
        data: "Tally vastaanottaa yhteyspyynnön teknisiä tietoja sekä lomakkeeseen kirjoittamasi viestin ja yhteystiedot. Lomake pyytää sähköpostia ja tarjoaa puhelinnumeron jättämisen. Tally toimii vastaustietojen käsittelijänä.",
        storage:
          "Tallyn skripti- ja lomakevastauksissa ei havaittu Set-Cookie-otsaketta. Upotetun lomakkeen kaikkia selaintallennuksia ei voi varmistaa pelkillä HTTP-otsakkeilla, joten evästeet on vielä tarkistettava selaintestillä.",
      },
      {
        name: "Tallyn lomakkeen kuvat (Pexels ja storage.tally.so)",
        when: "Kun lomake ja sen sisältö latautuvat.",
        data: "Lomakkeen taustakuva ja logo haetaan näistä palveluista, jolloin ne saavat kuvan lataamiseen liittyvät verkkopyyntötiedot, kuten IP-osoitteen.",
        storage:
          "Sivuston koodissa ei ole näille palveluille evästeitä asettavaa toimintoa. Palveluntarjoajien mahdolliset omat tallennukset kuuluvat niiden käytäntöihin.",
      },
      {
        name: "Gyyti API (api.gyyti.com)",
        when: "Vasta kun avaat verkkosivun kyytihakun tai päivität hakutulokset.",
        data: "Pyyntö sisältää haun alkamisajan. API näkee lisäksi tavalliset verkkopyynnön tiedot, kuten IP-osoitteen. Reittisuodattimet eivät lähde API:lle tämän verkkosivun koodissa.",
        storage:
          "Pyyntö ei lähetä API:lle selaimen evästeitä. Gyyti API käsittelee pyynnön vastausta varten, mutta ei tallenna haku- tai henkilötietoja eikä teknisiä pyyntö- tai IP-lokeja.",
      },
      {
        name: "Linkeistä avattavat palvelut",
        when: "Vain jos napsautat linkkiä.",
        data: "Bliq, WhatsApp, Instagram, TikTok, App Store, Google Play, Unsplash ja OpenStreetMap saavat tietoja vasta, kun siirryt niiden sivuille. Paikalliset sivukuvat ja karttagrafiikka eivät itsessään hae sisältöä näistä palveluista.",
        storage:
          "Kohdepalvelut käyttävät omia evästeitään ja tietosuojakäytäntöjään. Osa linkeistä estää lähetesivun välittämisen.",
      },
    ],
    storageHeading: "Evästeet ja selaintallennus",
    storageIntro:
      "Sivuston omasta aktiivisesta koodista ei löytynyt analytiikka- tai mainosevästeitä. Sivusto tallentaa kaksi käyttäjän valitsemaa asetusta selaimen localStorageen:",
    storageItems: [
      "gyyti-lang: valittu sivuston kieli.",
      "gyyti-theme: valittu väriteema (järjestelmä, vaalea tai tumma).",
      "Nämä eivät ole evästeitä, eikä niillä seurata käyttäjää eri sivustoilla. Ne säilyvät selaimessa, kunnes käyttäjä tyhjentää sivuston tallennustiedot.",
      "Tally-upotuksen selaintallennukset on kuvattu yllä. Jos tarkistus osoittaa, että sivulla käytetään ei-välttämättömiä evästeitä tai vastaavaa seurantaa, niitä ei oteta käyttöön ennen tarvittavaa suostumusta.",
    ],
    retentionHeading: "Säilytys",
    retention: [
      "Tallyyn lähetetyt yhteydenottovastaukset säilytetään enintään 12 kuukautta. Voit pyytää niiden poistamista aiemmin osoitteesta hello@gyyti.com. Tally kertoo poistavansa käyttäjän poistamat vastaustiedot varmuuskopioistaan viimeistään 90 päivän kuluessa.",
      "Kieli- ja teemavalinnat säilyvät selaimessa, kunnes tyhjennät sen sivustotiedot.",
      "Gyyti API käsittelee pyynnön teknisiä tietoja vain vastauksen muodostamiseksi eikä tallenna haku- tai henkilötietoja tai teknisiä pyyntö-/IP-lokeja. GitHub Pagesin omien turvallisuuslokien säilytys määräytyy GitHubin käytäntöjen mukaan.",
    ],
    transferHeading: "Palveluntarjoajat ja tietojen siirrot",
    transfers:
      "Tally ilmoittaa säilyttävänsä lomakevastaukset Euroopassa. Google Fonts ja GitHub käsittelevät teknisiä pyyntöjä omien palveluidensa kautta ja soveltavat omia tietosuoja- ja siirtokäytäntöjään. Lue lisää palveluntarjoajien ilmoituksista alla.",
    rightsHeading: "Oikeutesi",
    rights:
      "Voit ottaa yhteyttä rekisterinpitäjään ja pyytää pääsyä tietoihisi, niiden oikaisua tai poistamista tai käsittelyn rajoittamista. Voit myös vastustaa oikeutettuun etuun perustuvaa käsittelyä. Oikeuksien soveltuminen riippuu käsittelytilanteesta.",
    rightsList: [
      "Sähköposti: tuukka@gyyti.com tai hello@gyyti.com",
      "Voit pyytää tietojen siirtoa soveltuvissa tilanteissa ja peruuttaa suostumuksen, jos jokin käsittely perustuu suostumukseen.",
      "Voit tehdä valituksen Suomen tietosuojavaltuutetun toimistolle.",
    ],
    complaint:
      "Tämä ilmoitus koskee verkkosivua. Sovellusta koskeva yllä oleva maininta perustuu Gyyti-mobiilisovelluksen omaan tietosuojailmoitukseen eikä kata verkkosivun tai sen palveluntarjoajien käsittelyä.",
  },
  en: {
    title: "Privacy and cookies",
    closeLabel: "Close",
    updated: "Last updated: 15 November 2026",
    intro:
      "This notice covers the gyyti.com website, its contact form and the ride search on this page. The Gyyti mobile app's privacy notice states that the app does not collect information about users' use of the service or their technical environment. This app-specific statement does not describe processing by the website host, form provider or other external services.",
    controllerHeading: "Data controller",
    controller:
      "Tuukka Uusitalo, an individual. Gyyti is not currently operated through a company.",
    contact: "For privacy questions, contact:",
    scopeHeading: "What we process and why",
    scope:
      "We process only information needed to operate the website, provide features requested by visitors and respond to enquiries. No analytics or advertising pixels were found in the website code reviewed for this notice.",
    purposesHeading: "Purposes and legal bases",
    purposes: [
      "Displaying, operating and securing the website. Technical request data is processed to provide the service and keep it secure, based on the legitimate interest in operating a reliable website.",
      "Language and theme preferences. When you select a language or colour theme, your choice is stored in your browser so the site can remember it.",
      "Contact enquiries. Information entered in the Tally form is used to respond and handle your enquiry, based on the legitimate interest in responding or, where relevant, taking steps you ask for before a contract.",
      "Ride search. When you open the ride search, your browser requests open-ride data from the Gyyti API. The origin and destination filters you type are processed in your browser and are not sent in this API request.",
    ],
    servicesHeading: "External services and information",
    servicesIntro:
      "An external service receives at least the IP address and technical request information needed to establish a connection. Storage used by embedded content may vary with the provider's implementation.",
    services: [
      {
        name: "GitHub Pages (website hosting)",
        when: "When the page and its files are requested.",
        data: "GitHub says it logs visitors' IP addresses for security. Requests also include the requested address and ordinary browser request information.",
        storage:
          "The website code does not set a GitHub cookie. Retention of GitHub server logs is governed by GitHub's policies.",
      },
      {
        name: "Google Fonts (fonts.googleapis.com and fonts.gstatic.com)",
        when: "When the page loads and requests its fonts.",
        data: "Google receives font stylesheet and font-file requests and related technical connection data, such as the IP address.",
        storage:
          "The website code does not set a Google Fonts cookie and does not use Google Analytics or Google advertising pixels.",
      },
      {
        name: "Tally (contact form)",
        when: "The Tally embed script is loaded on the page; the form itself is lazy-loaded.",
        data: "Tally receives technical connection information and the message and contact details you enter. The form asks for an email address and offers an optional phone number. Tally processes form responses on the form owner's behalf.",
        storage:
          "No Set-Cookie header was observed in the current Tally script or form responses. HTTP headers alone cannot confirm all browser storage used inside the embedded form, so its cookies still need browser verification.",
      },
      {
        name: "Images in the Tally form (Pexels and storage.tally.so)",
        when: "When the form and its content load.",
        data: "The form's cover image and logo are requested from these services, which receive normal image-request information such as the IP address.",
        storage:
          "The website code does not set cookies for these services. Any provider-side storage is governed by their own policies.",
      },
      {
        name: "Gyyti API (api.gyyti.com)",
        when: "Only when you open the website ride search or refresh its results.",
        data: "The request includes the search start time. The API also receives ordinary request information, such as the IP address. The website code does not send the route filters to the API.",
        storage:
          "The request does not send browser cookies to the API. Gyyti API processes the request to return a response but does not store search or personal data, or technical request/IP logs.",
      },
      {
        name: "Services opened from links",
        when: "Only if you click a link.",
        data: "Bliq, WhatsApp, Instagram, TikTok, the App Store, Google Play, Unsplash and OpenStreetMap receive information when you visit their sites. Local site images and map graphics do not themselves request content from these services.",
        storage:
          "Those services use their own cookies and privacy policies. Some links prevent the referring page from being sent.",
      },
    ],
    storageHeading: "Cookies and browser storage",
    storageIntro:
      "No analytics or advertising cookies were found in the active website code. The site stores two preferences selected by the visitor in browser localStorage:",
    storageItems: [
      "gyyti-lang: selected website language.",
      "gyyti-theme: selected colour theme (system, light or dark).",
      "These are not cookies and are not used to track visitors across websites. They remain in the browser until its site data is cleared.",
      "Tally embed storage is described above. If a check finds non-essential cookies or similar tracking, they will not be enabled before any legally required consent is obtained.",
    ],
    retentionHeading: "Retention",
    retention: [
      "Contact-form responses stored in Tally are retained for up to 12 months. You can request earlier deletion at hello@gyyti.com. Tally says deleted response data is removed from its backups within 90 days.",
      "Language and theme preferences remain in your browser until you clear the site's stored data.",
      "Gyyti API processes technical request information only to return a response and does not store search or personal data or technical request/IP logs. GitHub Pages security-log retention is governed by GitHub's policies.",
    ],
    transferHeading: "Providers and data transfers",
    transfers:
      "Tally states that form responses are stored in Europe. Google Fonts and GitHub process technical requests through their services and apply their own privacy and transfer policies. See the providers' notices below.",
    rightsHeading: "Your rights",
    rights:
      "You can contact the data controller to request access to your data, correction or deletion, or restriction of processing. You may also object to processing based on legitimate interests. The rights that apply depend on the processing involved.",
    rightsList: [
      "Email: tuukka@gyyti.com or hello@gyyti.com",
      "You may request data portability where applicable and withdraw consent if any processing is based on consent.",
      "You can lodge a complaint with the Office of the Data Protection Ombudsman in Finland.",
    ],
    complaint:
      "This notice applies to the website. The app-specific statement above comes from the Gyyti mobile app's own privacy notice and does not cover processing by the website or its providers.",
  },
};

const providerPolicies = [
  {
    name: "GitHub",
    href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
  },
  { name: "Google", href: "https://policies.google.com/privacy" },
  { name: "Tally: form privacy", href: "https://tally.so/help/privacy-policy" },
  { name: "Tally: cookie notice", href: "https://tally.so/help/cookie-policy" },
  { name: "Pexels", href: "https://www.pexels.com/privacy-policy/" },
];

export function PrivacyNotice({
  lang,
  open,
  onOpenChange,
}: {
  lang: Lang;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const text = notice[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="privacy-modal-title"
      aria-describedby="privacy-modal-description"
      onCancel={() => onOpenChange(false)}
      onClose={() => onOpenChange(false)}
      className="fixed inset-0 m-auto h-[min(90dvh,900px)] max-h-[90dvh] w-[min(96vw,1100px)] max-w-none overflow-hidden rounded-xl border border-border bg-background p-0 text-foreground shadow-lg backdrop:bg-black/80"
    >
      <div className="flex h-full flex-col">
        <header className="relative shrink-0 border-b border-border p-5 pr-24 text-left sm:p-6">
          <button
            type="button"
            className="absolute right-5 top-5 rounded-sm px-2 py-1 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring sm:right-6 sm:top-6"
            onClick={() => onOpenChange(false)}
          >
            {text.closeLabel}
          </button>
          <p className="eyebrow">{text.updated}</p>
          <h2 id="privacy-modal-title" className="mt-2 text-2xl font-semibold">
            {text.title}
          </h2>
          <p id="privacy-modal-description" className="mt-3 leading-6 text-muted-foreground">
            {text.intro}
          </p>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="max-w-4xl">
            <div className="space-y-10">
              <section aria-labelledby="privacy-controller">
                <h3 id="privacy-controller">{text.controllerHeading}</h3>
                <p className="mt-3">{text.controller}</p>
                <p className="mt-3">
                  {text.contact} <a href="mailto:tuukka@gyyti.com">tuukka@gyyti.com</a>
                  {" / "}
                  <a href="mailto:hello@gyyti.com">hello@gyyti.com</a>
                </p>
              </section>

              <section aria-labelledby="privacy-scope">
                <h3 id="privacy-scope">{text.scopeHeading}</h3>
                <p className="mt-3">{text.scope}</p>
                <h4 className="mt-6 font-semibold">{text.purposesHeading}</h4>
                <ul className="mt-3 list-disc space-y-3 pl-6">
                  {text.purposes.map((purpose) => (
                    <li key={purpose}>{purpose}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="privacy-services">
                <h3 id="privacy-services">{text.servicesHeading}</h3>
                <p className="mt-3">{text.servicesIntro}</p>
                <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                  <table className="w-full min-w-[52rem] text-left text-sm">
                    <thead className="bg-background/70">
                      <tr>
                        <th scope="col" className="p-3 font-semibold">
                          {lang === "fi" ? "Palvelu" : "Service"}
                        </th>
                        <th scope="col" className="p-3 font-semibold">
                          {lang === "fi" ? "Milloin" : "When"}
                        </th>
                        <th scope="col" className="p-3 font-semibold">
                          {lang === "fi" ? "Tietoja" : "Information"}
                        </th>
                        <th scope="col" className="p-3 font-semibold">
                          {lang === "fi" ? "Evästeet ja tallennus" : "Cookies and storage"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {text.services.map((service) => (
                        <tr className="border-t border-border align-top" key={service.name}>
                          <th scope="row" className="min-w-44 p-3 font-medium">
                            {service.name}
                          </th>
                          <td className="min-w-40 p-3">{service.when}</td>
                          <td className="min-w-72 p-3">{service.data}</td>
                          <td className="min-w-72 p-3">{service.storage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section aria-labelledby="privacy-storage">
                <h3 id="privacy-storage">{text.storageHeading}</h3>
                <p className="mt-3">{text.storageIntro}</p>
                <ul className="mt-3 list-disc space-y-3 pl-6">
                  {text.storageItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="privacy-retention">
                <h3 id="privacy-retention">{text.retentionHeading}</h3>
                <ul className="mt-3 list-disc space-y-3 pl-6">
                  {text.retention.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="privacy-transfers">
                <h3 id="privacy-transfers">{text.transferHeading}</h3>
                <p className="mt-3">{text.transfers}</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {providerPolicies.map((provider) => (
                    <li key={provider.href}>
                      <a href={provider.href} target="_blank" rel="noreferrer">
                        {provider.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="privacy-rights">
                <h3 id="privacy-rights">{text.rightsHeading}</h3>
                <p className="mt-3">{text.rights}</p>
                <ul className="mt-3 list-disc space-y-2 pl-6">
                  {text.rightsList.map((right) => (
                    <li key={right}>{right}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">{text.complaint}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
