'use client';

import Link from 'next/link';
import { COMPANY, companyBtwLine, companyLocationLine } from '@/lib/company';

export default function VoorwaardenPage() {
  const lastUpdate = new Date().toLocaleDateString('nl-NL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const btwLine = companyBtwLine();

  return (
    <main className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 py-10 md:py-14">
        <Link
          href="/"
          className="text-gold hover:text-gold-light font-semibold mb-8 inline-flex min-h-[48px] items-center text-senior-xs"
        >
          ← Terug naar home
        </Link>

        <h1 className="font-serif font-semibold text-navy mb-3 leading-tight text-senior-2xl">
          Algemene voorwaarden
        </h1>
        <p className="text-navy/70 mb-8 text-senior-sm leading-relaxed max-w-2xl">
          Deze voorwaarden gelden voor de website {COMPANY.brandName}, de app Mijn Bibliotheek en
          de digitale lesmaterialen die u via {COMPANY.brandName}.nl koopt. Privacy staat apart op
          de{' '}
          <Link href="/privacy" className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light">
            privacy-pagina
          </Link>
          .
        </p>

        <div className="bg-paper rounded-senior border border-navy/10 p-6 sm:p-8 md:p-10 space-y-12">
          <p className="text-navy/55 text-senior-xs m-0">Laatste wijziging: {lastUpdate}</p>

          {/* 1 */}
          <section aria-labelledby="vw-1">
            <h2 id="vw-1" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              1. Gebruik van de website en gratis hulpmiddelen
            </h2>
            <div className="space-y-6 text-navy/85 text-senior-sm leading-relaxed">
              <p>
                {COMPANY.brandName} is een merk van {COMPANY.legalName}. Door de website en de
                gratis gidsen, uitleg en tools te gebruiken, gaat u akkoord met deze voorwaarden.
              </p>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">1.1 Gebruik</h3>
                <p>
                  U mag de site gebruiken voor persoonlijk, niet-commercieel gebruik. Misbruik,
                  verstoring of schade aan systemen of andere bezoekers is niet toegestaan.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">1.2 Gratis content</h3>
                <p>
                  Uitleg, gidsen en tools op de website zijn gratis. Betaalde producten (Mijn
                  Bibliotheek via Google Play, en digitaal lesmateriaal via deze website) vallen
                  onder de aparte onderdelen hieronder.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">1.3 Geen professioneel advies</h3>
                <p>
                  {COMPANY.brandName} biedt praktische uitleg, geen medisch, juridisch, financieel
                  of ander professioneel advies. U blijft zelf verantwoordelijk voor uw keuzes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">1.4 Intellectueel eigendom</h3>
                <p>
                  Teksten, afbeeldingen, video’s, logo’s en lay-out zijn eigendom van{' '}
                  {COMPANY.legalName} of van de rechtmatige eigenaar. Kopiëren, verspreiden of
                  commercieel gebruik zonder schriftelijke toestemming is niet toegestaan.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">1.5 Externe diensten</h3>
                <p>
                  Soms verwijzen wij naar externe platforms (bijvoorbeeld YouTube of Facebook).
                  Daarvoor gelden de voorwaarden van die aanbieders.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-navy/15" />

          {/* 2 */}
          <section aria-labelledby="vw-2">
            <h2 id="vw-2" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              2. Mijn Bibliotheek — app en webversie
            </h2>
            <div className="space-y-6 text-navy/85 text-senior-sm leading-relaxed">
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  2.1 Android-app (Google Play)
                </h3>
                <p className="mb-2">
                  De Android-app Mijn Bibliotheek is <strong>gratis te downloaden</strong> via de
                  Google Play Store. U kunt de app gratis installeren en uitproberen.
                </p>
                <p className="mb-2">
                  Voor <strong>onbeperkt aantal items</strong> (volledige functionaliteit) is een{' '}
                  <strong>eenmalige in-app-aankoop</strong> via Google Play nodig. Er is{' '}
                  <strong>geen abonnement</strong>.
                </p>
                <p className="mb-2">
                  Betaling en eventuele terugbetaling verlopen via Google Play, volgens de regels
                  van Google Play. De actuele prijs ziet u in de Play Store / in de app. Wij zien
                  geen betaalgegevens.
                </p>
                <p>
                  De licentie is voor persoonlijk gebruik en niet overdraagbaar naar andere
                  personen.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  2.2 Gratis webversie
                </h3>
                <p>
                  Op{' '}
                  <Link href="/bibliotheek" className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light">
                    seniorease.nl/bibliotheek
                  </Link>{' '}
                  kunt u Mijn Bibliotheek gratis in de browser gebruiken. Dat is een aparte,
                  gratis webversie. Er loopt geen betaling via Stripe of Google Play voor dit
                  browsergebruik. Bibliotheekgegevens blijven lokaal op uw apparaat.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">2.3 Gegevens in de app</h3>
                <ul className="list-disc list-inside ml-1 space-y-1">
                  <li>E-mailadres: voor licentie en communicatie waar van toepassing</li>
                  <li>Collectiegegevens: lokaal op uw apparaat</li>
                  <li>In-app-betalingen: via Google Play</li>
                </ul>
              </div>
            </div>
          </section>

          <hr className="border-navy/15" />

          {/* 3 */}
          <section aria-labelledby="vw-3">
            <h2 id="vw-3" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              3. Digitale lesmaterialen en downloads
            </h2>
            <div className="space-y-6 text-navy/85 text-senior-sm leading-relaxed">
              <p>
                Via {COMPANY.brandName}.nl kunt u digitaal lesmateriaal kopen. Dit omvat onder
                meer:
              </p>
              <ul className="list-disc list-inside ml-1 space-y-1">
                <li>
                  <strong>Lesmaterialen A–H</strong> — themapakketten en losse lessen (PDF’s)
                </li>
                <li>
                  <strong>Basisbundel A–G</strong> — nieuwe organisatiebundel met de bestaande
                  themapakketten A–G, inclusief Computer & laptop — basis
                </li>
                <li>
                  <strong>Eerdere aankopen A–H</strong> — wie eerder het complete
                  organisatiepakket A–H kocht, houdt die levering inclusief Pakket H
                </li>
                <li>
                  <strong>Pakket B – Digitale zelfredzaamheid</strong> — Nederlandse
                  achtlessencursus als ZIP, met organisatielicentie voor één locatie
                </li>
                <li>
                  <strong>ChatGPT-lespakket</strong> — één compleet cursusprogramma (ZIP met
                  PDF’s), met gebruiksrecht voor één locatie
                </li>
              </ul>
              <div className="rounded-senior border border-navy/10 bg-paper p-5">
                <p className="font-semibold text-navy mb-2">Productnamen op de website</p>
                <p className="mb-3">
                  Op de website gebruiken wij duidelijkere namen voor bestaande producten. Het gaat
                  om dezelfde producten, met dezelfde licentievoorwaarden en dezelfde rechten voor
                  bestaande klanten. In betaalbewijzen, e-mails en bestanden kan nog de eerdere
                  naam staan.
                </p>
                <ul className="list-disc list-inside ml-1 space-y-1">
                  <li>
                    <strong>Computer &amp; laptop – basis</strong> = het themapakket van vier
                    lessen dat eerder Pakket B: Computer &amp; laptop — basis heette (lessen B1–B4)
                  </li>
                  <li>
                    <strong>Digitale zelfredzaamheid – Computergebruik</strong> = Pakket B –
                    Digitale zelfredzaamheid, de achtlessencursus, in de uitvoeringen Nederlands,
                    Arabisch + Nederlands of beide
                  </li>
                  <li>
                    <strong>Complete basisbundel</strong> = Basisbundel A–G
                  </li>
                  <li>
                    <strong>AI in het dagelijks leven</strong> = Pakket H — AI in het dagelijks
                    leven
                  </li>
                </ul>
              </div>
              <p>
                U ontvangt <strong>digitale bestanden</strong> (PDF en/of ZIP, afhankelijk van het
                product). Er is <strong>geen fysieke verzending</strong>.
              </p>
              <p>
                U koopt een <strong>gebruiksrecht</strong>, geen eigendom van het auteursrecht.
                Gebruiksrechten staan op de productpagina en, waar meegeleverd, in de
                gebruikslicentie bij de download. Wij nemen geen rechten aan die daar niet staan.
              </p>
              <p>
                <strong>Actuele prijzen</strong> staan op de productpagina’s — onder meer{' '}
                <Link
                  href="/lesmateriaal"
                  className="text-gold hover:text-gold-light font-semibold underline underline-offset-2"
                >
                  themapakketten A–H
                </Link>{' '}
                en{' '}
                <Link
                  href="/lesmateriaal/pakket-b"
                  className="text-gold hover:text-gold-light font-semibold underline underline-offset-2"
                >
                  Pakket B – Digitale zelfredzaamheid
                </Link>
                {' '}en{' '}
                <Link
                  href="/lesmateriaal/chatgpt"
                  className="text-gold hover:text-gold-light font-semibold underline underline-offset-2"
                >
                  Praktisch werken met ChatGPT
                </Link>
                . Deze voorwaarden bevatten geen aparte prijslijst; bij twijfel geldt de prijs op
                de productpagina op het moment van aankoop.
              </p>
            </div>
          </section>

          <hr className="border-navy/15" />

          {/* 4 */}
          <section aria-labelledby="vw-4">
            <h2 id="vw-4" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              4. Organisatielicenties en toegestaan gebruik
            </h2>
            <div className="space-y-6 text-navy/85 text-senior-sm leading-relaxed">
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  4.1 Persoonlijk of groepsgebruik (A–H themapakket / losse les)
                </h3>
                <p>
                  Bedoeld voor eigen gebruik of één lesgroep. Commercieel hergebruik,
                  doorverkoop of openbaar online plaatsen is niet toegestaan zonder schriftelijke
                  toestemming.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  4.2 ChatGPT — compleet lespakket
                </h3>
                <p className="mb-2">
                  Eén product, één prijs. Het gebruiksrecht geldt voor{' '}
                  <strong>één locatie of vestiging</strong>, met onbeperkt hergebruik voor
                  meerdere lesgroepen op die locatie. Eigen begeleiders en vrijwilligers mogen de
                  draaiboeken en beamerpresentaties gebruiken. Afdrukken voor eigen deelnemers is
                  toegestaan.
                </p>
                <p>
                  Niet toegestaan: doorverkoop, verspreiding van het digitale lespakket buiten de
                  eigen organisatie, of gebruik op meerdere locaties onder dezelfde licentie.
                  Er is geen aparte particuliere of organisatielicentie voor ChatGPT.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  4.3 Basisbundel A–G — één locatie
                </h3>
                <p className="mb-2">
                  De Basisbundel A–G geeft gebruiksrecht voor{' '}
                  <strong>één fysieke locatie</strong> (bijvoorbeeld één bibliotheekvestiging of
                  buurthuis), met meerdere lesgroepen en begeleiders op die locatie. De bundel
                  bevat de bestaande themapakketten A–G, inclusief Computer & laptop — basis.
                  De achtlessencursus Digitale zelfredzaamheid zit daar niet in.
                </p>
                <p>
                  Niet toegestaan: doorverkoop, openbaar online delen, of structureel gebruik op
                  andere locaties zonder aparte licentie.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  4.4 Eerdere organisatielicentie A–H
                </h3>
                <p>
                  Wie eerder het complete organisatiepakket A–H kocht, houdt het gebruiksrecht
                  en de levering van die aankoop, inclusief Pakket H.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">
                  4.5 Pakket B – Digitale zelfredzaamheid
                </h3>
                <p className="mb-2">
                  Digitale zelfredzaamheid is een organisatielicentie voor één locatie, met
                  onbeperkt hergebruik voor eigen lesgroepen, afdrukrechten voor eigen
                  deelnemers en gebruik door meerdere begeleiders op die locatie. Levering
                  gebeurt als ZIP. Na het uitpakken opent u eerst Start hier.
                </p>
                <p className="mb-2">
                  Lesmateriaal in het Nederlands kost eenmalig €199 inclusief btw.
                  Tweetalig lesmateriaal: Arabisch en Nederlands kost eenmalig €299
                  inclusief btw. Beide taaluitvoeringen samen kosten eenmalig €399
                  inclusief btw en leveren beide ZIP-bestanden.
                </p>
                <p>
                  Voor meerdere locaties geldt een offerte.
                </p>
              </div>
              <p>
                Er is <strong>geen automatische belofte</strong> van twaalf maanden gratis
                inhoudelijke updates. U ontvangt de versie die u koopt; eventuele correcties
                delen wij alleen als wij dat zo aanbieden.
              </p>
            </div>
          </section>

          <hr className="border-navy/15" />

          {/* 5 */}
          <section aria-labelledby="vw-5">
            <h2 id="vw-5" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              5. Betaling, levering en downloadondersteuning
            </h2>
            <div className="space-y-6 text-navy/85 text-senior-sm leading-relaxed">
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">5.1 Betaling</h3>
                <p>
                  Digitale lesmaterialen op {COMPANY.brandName}.nl betaalt u via{' '}
                  <strong>Stripe</strong> (bijvoorbeeld iDEAL of creditcard). Mijn Bibliotheek
                  Android betaalt u via <strong>Google Play</strong> (in-app). Prijzen op de
                  website zijn inclusief btw, tenzij anders vermeld.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">5.2 Levering</h3>
                <p>
                  Na geslaagde betaling krijgt u een bevestigingsmail. Daarna kunt u de
                  downloadlinks zelf starten, op de bedanktpagina en in die mail. Links zijn
                  beperkt geldig; sla de bestanden op uw eigen computer op. Pakket B –
                  Digitale zelfredzaamheid wordt als ZIP geleverd.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">5.3 Downloadhulp</h3>
                <p>
                  Werkt een link niet of ontbreekt een bestand? Mail{' '}
                  <a
                    href={`mailto:${COMPANY.emailSupport}`}
                    className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light"
                  >
                    {COMPANY.emailSupport}
                  </a>
                  . Wij helpen u zo snel mogelijk opnieuw aan de juiste download.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">5.4 Factuur</h3>
                <p>
                  U ontvangt van Stripe een betalingsbewijs. Een officiële factuur op naam van uw
                  organisatie leveren wij <strong>op verzoek</strong>, en standaard wanneer dat
                  wettelijk verplicht is. Facturatie kan in de toekomst via e-Boekhouden.nl
                  verlopen.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-navy/15" />

          {/* 6 */}
          <section aria-labelledby="vw-6">
            <h2 id="vw-6" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              6. Herroepingsrecht en wettelijke consumentenrechten
            </h2>
            <div className="space-y-6 text-navy/85 text-senior-sm leading-relaxed">
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">6.1 Consumenten — digitaal lesmateriaal</h3>
                <p className="mb-2">
                  Koopt u als consument digitaal lesmateriaal dat niet op een materiële drager
                  wordt geleverd, dan geldt in beginsel een wettelijke bedenktijd.
                </p>
                <p className="mb-2">
                  Omdat de download <strong>direct na betaling</strong> beschikbaar komt, vragen
                  wij vóór de betaling uw <strong>uitdrukkelijke toestemming</strong> om meteen te
                  leveren, én uw erkenning dat u het herroepingsrecht verliest zodra de levering is
                  begonnen — voor zover de wet dat toestaat. Die toestemming is niet vooraf
                  aangevinkt en wordt vastgelegd bij de bestelling. U ontvangt een bevestiging
                  per e-mail, voordat u zelf de download start.
                </p>
                <p className="mb-2">
                  <strong>Zonder</strong> die toestemming starten wij de directe digitale levering
                  niet via deze checkout. Wij schrijven niet dat het herroepingsrecht “automatisch”
                  vervalt zonder deze stappen.
                </p>
                <p>
                  Een herroepingsverzoek kunt u indienen via de{' '}
                  <Link href="/herroepen" className="text-gold hover:text-gold-light font-semibold underline underline-offset-2">
                    online herroepingsfunctie
                  </Link>
                  . U ontvangt daarvan een ontvangstbevestiging.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">6.2 Organisaties / zakelijke kopers</h3>
                <p>
                  Koopt u als organisatie of onderneming, dan geldt het herroepingsrecht voor
                  consumenten mogelijk niet. Neem bij twijfel contact op vóór aankoop. Rechten bij
                  gebrekkige digitale producten blijven van toepassing volgens de wet.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">6.3 Gebrekkige inhoud</h3>
                <p>
                  Is het bestand beschadigd, onvolledig of niet wat u redelijkerwijs mocht
                  verwachten? Dan behoudt u de wettelijke rechten die daarop van toepassing zijn.
                  Neem contact op via {COMPANY.emailSupport}.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-navy mb-2 text-senior-base">6.4 Mijn Bibliotheek (Google Play)</h3>
                <p>
                  Voor de in-app-aankoop gelden de retour- en herroepingsregels van Google Play.
                </p>
              </div>
            </div>
          </section>

          <hr className="border-navy/15" />

          {/* 7 */}
          <section aria-labelledby="vw-7">
            <h2 id="vw-7" className="font-serif font-semibold text-navy mb-6 text-[1.4rem] sm:text-senior-xl leading-tight hyphens-auto [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              7. Contactgegevens en klachten
            </h2>
            <div className="space-y-4 text-navy/85 text-senior-sm leading-relaxed">
              <p className="m-0">
                <strong>{COMPANY.brandName}</strong> is een merk van{' '}
                <strong>{COMPANY.legalName}</strong>.
                <br />
                KvK: {COMPANY.kvk}
                <br />
                Vestigingsadres: {companyLocationLine()}
                {btwLine ? (
                  <>
                    <br />
                    {btwLine}
                  </>
                ) : null}
              </p>
              <p className="m-0">
                Algemeen:{' '}
                <a
                  href={`mailto:${COMPANY.emailGeneral}`}
                  className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light"
                >
                  {COMPANY.emailGeneral}
                </a>
                <br />
                Bestellingen en downloads:{' '}
                <a
                  href={`mailto:${COMPANY.emailSupport}`}
                  className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light"
                >
                  {COMPANY.emailSupport}
                </a>
                <br />
                Of via de{' '}
                <Link href="/contact" className="font-semibold text-gold underline underline-offset-2 hover:text-gold-light">
                  contactpagina
                </Link>
                .
              </p>
              <p className="m-0">
                Heeft u een klacht over een bestelling of download? Mail {COMPANY.emailSupport} met
                uw bestelgegevens. Wij reageren zo spoedig mogelijk, doorgaans binnen 1–2
                werkdagen.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
