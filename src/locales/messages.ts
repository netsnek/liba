/**
 * Localizable strings for barbara-mauz.at.
 *
 * Flat PascalCase keys, one catalogue per locale. The German catalogue is the
 * source of truth: it collects every hardcoded string the site renders (the
 * navigation, the footer, the contact modal and its toasts, the 404 page, the
 * search button, the recipe index, the map's consent notice) together with the
 * `defaultValue` of every jaen CMS field, so that each locale renders in its own
 * language before anyone has edited it in the CMS.
 *
 * Jaen fields keep their field NAMES; only their default value is carried here.
 * The CMS still owns the published text — a locale whose page has been edited
 * renders what the editor wrote, and these values are what a page falls back to
 * until then. That is why they matter more here than they would on a
 * single-language site: /sl/, /it/ and /en/ start out with no CMS content at
 * all.
 *
 * German is the site's own language and is served unprefixed. Slovene and
 * Italian are here because Klagenfurt is twenty minutes from one border and
 * ninety from the other, and Barbara's clients come from both sides of them.
 *
 * Components read the catalogue through react-intl (see src/wrap-page-element.
 * tsx). Keys missing from a locale fall back to the German value.
 *
 * NOT TRANSLATED, on purpose:
 *   - the postal address (Sterneckstraße 23/20, 9020 Klagenfurt). A street is
 *     not translated; a postal address that has been translated cannot be
 *     posted to.
 *   - names, of people and of businesses.
 *   - the recipe titles and article titles, which are CMS content rather than
 *     chrome and are translated as content, per locale, in jaen-data.
 */

export const defaultLocale = 'de';

/**
 * Every locale the site is built in, default first.
 *
 * Kept in step with the `i18n.locales` list in gatsby-config.ts by hand: that
 * one is read at build time by gatsby-source-jaen to fan the pages out, this one
 * at runtime by the language switcher. A locale in one and not the other is
 * either a page nobody can reach or a switch entry that 404s.
 */
export const locales = ['de', 'sl', 'it', 'en'] as const;

export type Locale = (typeof locales)[number];

export const messagesDe = {
  // --- Navigation (src/components/navigation/AltTopNav.tsx) -----------------
  NavAbout: 'Über mich',
  NavCourses: 'Kurse & Webinare',
  NavRecipes: 'Rezepte',
  NavBlog: 'Blog',
  NavContact: 'Kontakt',
  NavFollowMe: 'Folge mir auf',
  NavOfficeHeading: 'Im Herzen von Klagenfurt',
  NavSearch: 'Suche',
  LanguageSwitcherLabel: 'Sprache',

  // The three-word eyebrow above the hero, set in the handwritten face and
  // separated by coloured middots. Three keys rather than one string, because
  // the middots are markup and each word is sized independently.
  EyebrowHealthy: 'Gesund',
  EyebrowSimple: 'Einfach',
  EyebrowHonest: 'Ehrlich',
  // The hero's and the Pains section's contact buttons. The same invitation
  // also sits on the Sweets and LastCall buttons, which carry their own keys
  // because those two are section-specific fields; all four German values are
  // identical and the translations agree.
  ContactCta: 'Lernen wir uns kennen',

  // --- Home page ------------------------------------------------------------
  // Hero (src/components/sections/Hero.tsx). The <u> marks are the hand-drawn
  // underline the design puts under the two nouns, so they travel with the
  // sentence and land under whichever words carry it in each language.
  HeroTitle:
    'Dein <u>Leben</u>. <br/> Deine <u>Ernährung</u>. <br/> Perfekt abgestimmt.',
  HeroLead:
    'Werde dir bewusst, wie deine Ernährung Körper und Geist beeinflusst – und erlerne die Kunst, dein Wohlbefinden gezielt zu steuern.',

  // Mushroom (src/components/sections/Mushroom.tsx)
  MushroomSectionHeading1: 'Gesund muss nicht kompliziert sein.',
  MushroomSectionSubheading1:
    '“Gesunde ausgewogene Ernährung ist der einfachste und günstigste Weg deine Gesundheit und deine Lebensqualität signifikant zu verbessern.”',

  // Pains (src/components/sections/Pains.tsx). The <i> spans are set in the
  // handwritten face, so they have to sit on the same words after translation.
  PainsSectionHeading1:
    'Fühlst du dich im Alltag <i>energielos</i>?<br/>\nStrebst du danach, endlich <i>konzentrierter</i> arbeiten zu können?<br/>\nFühlst du dich abends regelmäßig <i>erschöpft und ausgebrannt</i>?<br/>\nMöchtest du deine Zeit <i>aktiver und erfüllter</i> nutzen können?<br/>',
  PainsSectionHeading2:
    'Wenn du dich in den Punkten wiederfindest, stehen die Chancen gut, dass du von einem unverbindlichen Kennenlernen profitieren wirst.',
  PainsSectionSubheading1:
    'Mein Ziel ist es, dass du nicht nur deine eigenen Ziele übertriffst, sondern auch außerhalb der Arbeit aktiv und erfüllt leben kannst. Jeder Tag bietet dir 24 Stunden. Wenn du gesunde 8 Stunden schläfst, bleiben dir noch 16 wertvolle Stunden – und jede einzelne davon sollte lebenswert sein.',
  PainsSectionFreeCall:
    '<u>Kostenlos und unverbindlich.<br/> Eine Stunde nur für dich.</u>',

  // Special (src/components/sections/Special.tsx)
  SpecialSectionHeading1: 'Jeder Mensch ist einzigartig.',
  SpecialSectionHeading2:
    'Auf dich angepasste Ernährung verleiht dir mehr Energie und Konzentration für den Alltag und schafft so zusätzlichen Freiraum für dich und deine Liebsten.',

  // Sweets (src/components/sections/Sweets.tsx)
  SweetsSectionHeading2:
    'Du liebst Süßigkeiten, genießt gelegentlich frittierte Speisen und findest es schwer, auf etwas zu verzichten?',
  SweetsSectionSubheading1:
    '<b>Deine Ernährung sollte deine Vorlieben berücksichtigen.</b>\n<br/><br/>\nAuch die Bedürfnisse deiner Partnerin, deines Partners oder deiner Kinder sind wichtig für deine Ernährungsplanung.\n<br/><br/>\nOb du beruflich oft unterwegs bist und häufig außer Haus isst oder es vorziehst, selbst zu kochen und deine Mahlzeiten daheim zuzubereiten – wir gestalten einen Ernährungsplan, der zu deinem Lebensstil passt.',
  SweetsSectionButton: 'Lernen wir uns kennen',

  // Muffin (src/components/sections/Muffin.tsx)
  MuffinSectionHeading1:
    'Gesunde Ernährung lässt sich nur nachhaltig beibehalten, wenn du dich damit wohl fühlst.',

  // Customer (src/components/sections/Customer.tsx)
  CustomerButton: 'Finden wir heraus, wie du von mir profitierst',
  customertopheading1: 'Meine Kunden',
  customerheading1:
    'Du bist Unternehmer und möchtest den ganzen Tag über konzentriert Entscheidungen treffen?',
  customertext1:
    'Wir lernen gemeinsam kennen, wie dein Körper auf unterschiedliche Lebensmittel reagiert. Auf was solltest du beim schnellen Mittagessen achten? Welche Essgewohnheiten bringen dir Energie, welche mindern sie? Mit welchen Lebensmitteln gelingt eine gesunde, selbstgekochte Mahlzeit, wenns nur 10 Minuten dauern darf?',
  customerheading2:
    'Du bist Mutter/Vater und möchtest mehr Zeit für deine Familie schaffen?',
  customertext2:
    'Wichtig ist, dass jeder gerne bei der Ernährungsweise mitmacht und dass das Kochen keine Stunden benötigt. Wie kann man sich ausführlich belohnen, ohne gesunde Routinen zu brechen? Ziel ist es, dass ihr auch abends noch Energie für Aktivitäten oder für gemeinsame Hausaufgaben habt.',
  customerheading3:
    'Du arbeitest körperlich und hast am Abend keine Energie mehr für deine persönlichen Bedürfnisse?',
  customertext3:
    'Von was profitiert dein Körper? Woher nimmt dein Körper die Energie? Wir finden heraus, welche Speisen nicht nur ausreichend Energie für den Alltag bringen, sondern auch deine Gesundheit nachhaltig verbessern.',
  customerbottomtext:
    'Jeder Mensch profitiert von mehr Energie und klareren Gedanken. Wir erhöhen deine Lebensqualität, indem du deinen Körper besser zu verstehen lernst.',

  // LastCall (src/components/sections/LastCall.tsx)
  LastCallSectionHeading2: 'Noch Fragen?',
  LastCallSectionSubheading1:
    'Ganz normal. Ein halbstündiges Gespräch reicht, damit wir uns gegenseitig kennenlernen und feststellen können, ob wir gut zusammenarbeiten würden.',
  LastCallButton: 'Lernen wir uns kennen',
  LastCallImageAlt: 'Barbara',

  // --- Recipes (src/components/sections/RecipesHero.tsx, RezepteIndex.tsx) ---
  RecipeHeroTitle: '<u>Rezepte</u>',
  RecipeHeroLead:
    'Werde dir bewusst, wie deine Ernährung Körper und Geist beeinflusst – und erlerne die Kunst, dein Wohlbefinden gezielt zu steuern.',
  RecipeLead2: 'Was gibts heute?',
  RecipesFilterAll: 'Alle',
  RecipesNewest: 'Neue Rezepte',
  RecipesAlphabetical: 'Alle Rezepte - nach Buchstaben sortiert',

  // --- Contact modal (src/components/ContactModal/ContactModal.tsx) ---------
  ContactTitle: 'Kontaktiere mich',
  ContactFirstName: 'Vorname',
  ContactFirstNamePlaceholder: 'Max',
  ContactLastName: 'Nachname',
  ContactLastNamePlaceholder: 'Mustermann',
  ContactEmail: 'E-Mail',
  ContactEmailPlaceholder: 'max.mustermann@example.com',
  ContactPhone: 'Telefonnummer',
  ContactMessage: 'Wie kann ich dir helfen?',
  ContactMessagePlaceholder: 'Nachricht',
  ContactSubmit: 'Senden',
  ContactToastSuccessTitle: 'Erfolg',
  ContactToastSuccessDescription: 'Deine Nachricht wurde erfolgreich versendet.',
  ContactToastErrorTitle: 'Fehler',
  ContactToastErrorDescription: 'Es ist ein Fehler aufgetreten.',

  // --- The confirmation mail (src/services/contact.tsx) --------------------
  // emailwerk renders the confirmation server-side from the same values the
  // contact send carries, so the only way the visitor's language reaches that
  // mail is to send the text with it. Each key matches a `t_` placeholder in
  // the "Contact Confirmation" template on emailwerk.com.
  MailConfirmSubject: 'Deine Anfrage auf barbara-mauz.at',
  MailConfirmTitle: 'Deine Anfrage',
  MailConfirmHeading: 'Kontaktanfrage',
  MailConfirmThanks:
    'Vielen Dank für deine Anfrage. Ich melde mich so schnell wie möglich bei dir.',
  MailConfirmLabelName: 'Name:',
  MailConfirmLabelEmail: 'E-Mail:',
  MailConfirmLabelPhone: 'Telefonnummer:',
  MailConfirmLabelMessage: 'Nachricht:',
  MailConfirmQuestions:
    'Hast du noch Fragen? Dann schreib mir gerne an {mail} oder ruf mich unter {phone} an.',
  MailConfirmRights: 'Alle Rechte vorbehalten. © {year} Barbara Mauz',
  MailConfirmWebsite: 'Webseite',
  MailConfirmImprint: 'Impressum',

  // --- 404 (src/pages/404.tsx) ---------------------------------------------
  NotFoundTitle: 'Seite nicht gefunden',
  NotFoundText: 'Diese Seite existiert nicht.',
  NotFoundBack: 'Zurück zur Startseite',

  // --- Map consent (src/components/GoogleMaps.tsx) -------------------------
  MapsUnavailable: 'Google Maps ist nicht verfügbar',
  MapsEnableCookies: 'Analyse Cookies aktivieren',

  // --- Footer (src/components/sections/Footer.tsx) -------------------------
  // The copyright line is CMS content and reads as it does on the live site.
  FooterBottomText:
    'Copyright © 2024 Netsnek, Florian Herbert Kleber IT & Kanbon GmbH. All rights reserved.'
};

export type Messages = typeof messagesDe;

/**
 * Slovene.
 *
 * Barbara addresses her readers with the informal "du" throughout, so Slovene
 * takes "ti" and the verb forms that go with it. The two idioms worth naming:
 * "Kaj je danes na jedilniku?" is what "Was gibts heute?" actually asks, and
 * "Spoznajva se" is the reciprocal dual, which is the natural way to say "let
 * us two get to know each other" and is exactly the situation.
 */
export const messagesSl: Partial<Messages> = {
  NavAbout: 'O meni',
  NavCourses: 'Tečaji in spletni seminarji',
  NavRecipes: 'Recepti',
  NavBlog: 'Blog',
  NavContact: 'Kontakt',
  NavFollowMe: 'Spremljaj me na',
  NavOfficeHeading: 'V srcu Celovca',
  NavSearch: 'Iskanje',
  LanguageSwitcherLabel: 'Jezik',

  EyebrowHealthy: 'Zdravo',
  EyebrowSimple: 'Preprosto',
  EyebrowHonest: 'Iskreno',
  ContactCta: 'Spoznajva se',

  HeroTitle:
    'Tvoje <u>življenje</u>. <br/> Tvoja <u>prehrana</u>. <br/> Popolnoma usklajena.',
  HeroLead:
    'Zavedaj se, kako tvoja prehrana vpliva na telo in duha – in nauči se veščine, da svoje počutje usmerjaš načrtno.',

  MushroomSectionHeading1: 'Zdravo ni nujno zapleteno.',
  MushroomSectionSubheading1:
    '“Zdrava in uravnotežena prehrana je najpreprostejša in najcenejša pot, da občutno izboljšaš svoje zdravje in kakovost življenja.”',

  PainsSectionHeading1:
    'Se v vsakdanu počutiš <i>brez energije</i>?<br/>\nSi želiš končno delati <i>bolj zbrano</i>?<br/>\nSi zvečer redno <i>izčrpan in izgorel</i>?<br/>\nBi rad svoj čas izkoristil <i>bolj dejavno in izpolnjeno</i>?<br/>',
  PainsSectionHeading2:
    'Če se v teh točkah prepoznaš, so možnosti dobre, da ti bo neobvezujoč uvodni pogovor koristil.',
  PainsSectionSubheading1:
    'Moj cilj je, da ne presežeš le svojih ciljev, ampak tudi zunaj dela živiš dejavno in izpolnjeno. Vsak dan ti ponuja 24 ur. Če zdravo prespiš 8 ur, ti ostane še 16 dragocenih ur – in vsaka posamezna med njimi je vredna, da jo živiš.',
  PainsSectionFreeCall:
    '<u>Brezplačno in neobvezujoče.<br/> Ena ura samo zate.</u>',

  SpecialSectionHeading1: 'Vsak človek je edinstven.',
  SpecialSectionHeading2:
    'Prehrana, prilagojena tebi, ti daje več energije in zbranosti za vsakdan ter tako ustvarja dodaten prostor zate in za tvoje najbližje.',

  SweetsSectionHeading2:
    'Obožuješ sladkarije, občasno uživaš v ocvrtih jedeh in se ti je težko čemu odpovedati?',
  SweetsSectionSubheading1:
    '<b>Tvoja prehrana naj upošteva tvoje okuse.</b>\n<br/><br/>\nPomembne so tudi potrebe tvoje partnerke, tvojega partnerja ali tvojih otrok.\n<br/><br/>\nNaj boš službeno pogosto na poti in ješ zunaj ali pa raje kuhaš sam in obroke pripravljaš doma – sestavila bova prehranski načrt, ki se prilega tvojemu načinu življenja.',
  SweetsSectionButton: 'Spoznajva se',

  MuffinSectionHeading1:
    'Zdrave prehrane se je mogoče trajno držati le, če se ob njej dobro počutiš.',

  CustomerButton: 'Ugotoviva, kako lahko koristim tebi',
  customertopheading1: 'Moje stranke',
  customerheading1:
    'Si podjetnik in bi rad ves dan zbrano sprejemal odločitve?',
  customertext1:
    'Skupaj spoznava, kako se tvoje telo odziva na različna živila. Na kaj paziti pri hitrem kosilu? Katere prehranske navade ti dajejo energijo in katere jo jemljejo? S katerimi živili uspe zdrav, doma skuhan obrok, ko je na voljo le 10 minut?',
  customerheading2:
    'Si mama ali oče in bi rad pridobil več časa za svojo družino?',
  customertext2:
    'Pomembno je, da pri načinu prehranjevanja vsak sodeluje z veseljem in da kuhanje ne vzame ur. Kako se izdatno nagraditi, ne da bi prekinil zdrave navade? Cilj je, da imate tudi zvečer še energijo za dejavnosti ali za skupno domačo nalogo.',
  customerheading3:
    'Delaš fizično in zvečer nimaš več energije za svoje osebne potrebe?',
  customertext3:
    'Od česa ima tvoje telo korist? Od kod tvoje telo jemlje energijo? Ugotovila bova, katere jedi ne prinesejo le dovolj energije za vsakdan, ampak tudi trajno izboljšajo tvoje zdravje.',
  customerbottomtext:
    'Vsak človek pridobi z več energije in jasnejšimi mislimi. Kakovost tvojega življenja zvišava tako, da se naučiš bolje razumeti svoje telo.',

  LastCallSectionHeading2: 'Še vprašanja?',
  LastCallSectionSubheading1:
    'Povsem običajno. Polurni pogovor zadošča, da se spoznava in ugotoviva, ali bi dobro sodelovala.',
  LastCallButton: 'Spoznajva se',
  LastCallImageAlt: 'Barbara',

  RecipeHeroTitle: '<u>Recepti</u>',
  RecipeHeroLead:
    'Zavedaj se, kako tvoja prehrana vpliva na telo in duha – in nauči se veščine, da svoje počutje usmerjaš načrtno.',
  RecipeLead2: 'Kaj je danes na jedilniku?',
  RecipesFilterAll: 'Vsi',
  RecipesNewest: 'Novi recepti',
  RecipesAlphabetical: 'Vsi recepti – po abecedi',

  ContactTitle: 'Piši mi',
  ContactFirstName: 'Ime',
  ContactFirstNamePlaceholder: 'Janez',
  ContactLastName: 'Priimek',
  ContactLastNamePlaceholder: 'Novak',
  ContactEmail: 'E-pošta',
  ContactEmailPlaceholder: 'janez.novak@primer.si',
  ContactPhone: 'Telefonska številka',
  ContactMessage: 'Kako ti lahko pomagam?',
  ContactMessagePlaceholder: 'Sporočilo',
  ContactSubmit: 'Pošlji',
  ContactToastSuccessTitle: 'Uspelo je',
  ContactToastSuccessDescription: 'Tvoje sporočilo je bilo uspešno poslano.',
  ContactToastErrorTitle: 'Napaka',
  ContactToastErrorDescription: 'Prišlo je do napake.',

  MailConfirmSubject: 'Tvoje povpraševanje na barbara-mauz.at',
  MailConfirmTitle: 'Tvoje povpraševanje',
  MailConfirmHeading: 'Kontaktno povpraševanje',
  MailConfirmThanks:
    'Najlepša hvala za tvoje povpraševanje. Oglasim se ti takoj, ko bo mogoče.',
  MailConfirmLabelName: 'Ime:',
  MailConfirmLabelEmail: 'E-pošta:',
  MailConfirmLabelPhone: 'Telefonska številka:',
  MailConfirmLabelMessage: 'Sporočilo:',
  MailConfirmQuestions:
    'Imaš še kakšno vprašanje? Piši mi na {mail} ali me pokliči na {phone}.',
  MailConfirmRights: 'Vse pravice pridržane. © {year} Barbara Mauz',
  MailConfirmWebsite: 'Spletna stran',
  MailConfirmImprint: 'Impresum',

  NotFoundTitle: 'Strani ni mogoče najti',
  NotFoundText: 'Ta stran ne obstaja.',
  NotFoundBack: 'Nazaj na domačo stran',

  MapsUnavailable: 'Google Zemljevidi niso na voljo',
  MapsEnableCookies: 'Omogoči analitične piškotke'
};

/**
 * Italian.
 *
 * Informal "tu" throughout, matching the German. "Conosciamoci" carries the
 * same invitation as "Lernen wir uns kennen" without the stiffness of a literal
 * rendering.
 */
export const messagesIt: Partial<Messages> = {
  NavAbout: 'Chi sono',
  NavCourses: 'Corsi e webinar',
  NavRecipes: 'Ricette',
  NavBlog: 'Blog',
  NavContact: 'Contatti',
  NavFollowMe: 'Seguimi su',
  NavOfficeHeading: 'Nel cuore di Klagenfurt',
  NavSearch: 'Cerca',
  LanguageSwitcherLabel: 'Lingua',

  EyebrowHealthy: 'Sano',
  EyebrowSimple: 'Semplice',
  EyebrowHonest: 'Onesto',
  ContactCta: 'Conosciamoci',

  HeroTitle:
    'La tua <u>vita</u>. <br/> La tua <u>alimentazione</u>. <br/> In perfetto equilibrio.',
  HeroLead:
    'Renditi conto di come la tua alimentazione influisce su corpo e mente – e impara l’arte di guidare il tuo benessere con intenzione.',

  MushroomSectionHeading1: 'Sano non vuol dire complicato.',
  MushroomSectionSubheading1:
    '“Un’alimentazione sana ed equilibrata è la via più semplice ed economica per migliorare in modo sensibile la tua salute e la tua qualità di vita.”',

  PainsSectionHeading1:
    'Ti senti <i>senza energie</i> nella vita di tutti i giorni?<br/>\nDesideri finalmente lavorare <i>più concentrato</i>?<br/>\nLa sera ti senti regolarmente <i>sfinito e svuotato</i>?<br/>\nVorresti vivere il tuo tempo <i>in modo più attivo e appagante</i>?<br/>',
  PainsSectionHeading2:
    'Se ti ritrovi in questi punti, ci sono buone probabilità che un primo colloquio senza impegno ti sia utile.',
  PainsSectionSubheading1:
    'Il mio obiettivo è che tu non superi soltanto i tuoi traguardi, ma che viva in modo attivo e appagante anche fuori dal lavoro. Ogni giorno ti offre 24 ore. Se ne dormi 8 in modo sano, te ne restano 16 preziose – e ognuna di esse merita di essere vissuta.',
  PainsSectionFreeCall:
    '<u>Gratuito e senza impegno.<br/> Un’ora solo per te.</u>',

  SpecialSectionHeading1: 'Ogni persona è unica.',
  SpecialSectionHeading2:
    'Un’alimentazione cucita su di te ti dà più energia e più concentrazione per la giornata, e così crea spazio in più per te e per le persone a cui tieni.',

  SweetsSectionHeading2:
    'Ami i dolci, ogni tanto ti concedi un fritto e fai fatica a rinunciare a qualcosa?',
  SweetsSectionSubheading1:
    '<b>La tua alimentazione deve tenere conto dei tuoi gusti.</b>\n<br/><br/>\nAnche le esigenze della tua compagna, del tuo compagno o dei tuoi figli contano nella pianificazione.\n<br/><br/>\nChe tu viaggi spesso per lavoro e mangi fuori, o che preferisca cucinare e preparare i pasti a casa – costruiamo un piano alimentare che si adatta al tuo stile di vita.',
  SweetsSectionButton: 'Conosciamoci',

  MuffinSectionHeading1:
    'Un’alimentazione sana si mantiene nel tempo solo se ti ci trovi bene.',

  CustomerButton: 'Scopriamo come posso esserti utile',
  customertopheading1: 'I miei clienti',
  customerheading1:
    'Sei un imprenditore e vuoi prendere decisioni con lucidità per tutta la giornata?',
  customertext1:
    'Scopriamo insieme come il tuo corpo reagisce ai diversi alimenti. A cosa fare attenzione in un pranzo veloce? Quali abitudini alimentari ti danno energia e quali te la tolgono? Con quali alimenti riesce un pasto sano, cucinato da te, quando hai solo 10 minuti?',
  customerheading2:
    'Sei mamma o papà e vuoi guadagnare più tempo per la tua famiglia?',
  customertext2:
    'È importante che tutti partecipino volentieri e che cucinare non richieda ore. Come concedersi una ricompensa piena senza rompere le buone abitudini? L’obiettivo è che alla sera vi resti energia per le attività o per i compiti da fare insieme.',
  customerheading3:
    'Fai un lavoro fisico e alla sera non hai più energia per ciò che conta per te?',
  customertext3:
    'Di cosa beneficia il tuo corpo? Da dove prende l’energia? Scopriamo quali piatti non solo danno energia sufficiente per la giornata, ma migliorano anche la tua salute nel tempo.',
  customerbottomtext:
    'Ogni persona guadagna da più energia e da pensieri più chiari. Alziamo la tua qualità di vita insegnandoti a capire meglio il tuo corpo.',

  LastCallSectionHeading2: 'Altre domande?',
  LastCallSectionSubheading1:
    'Del tutto normale. Basta una mezz’ora di conversazione per conoscerci e capire se lavoreremmo bene insieme.',
  LastCallButton: 'Conosciamoci',
  LastCallImageAlt: 'Barbara',

  RecipeHeroTitle: '<u>Ricette</u>',
  RecipeHeroLead:
    'Renditi conto di come la tua alimentazione influisce su corpo e mente – e impara l’arte di guidare il tuo benessere con intenzione.',
  RecipeLead2: 'Cosa si mangia oggi?',
  RecipesFilterAll: 'Tutte',
  RecipesNewest: 'Ricette nuove',
  RecipesAlphabetical: 'Tutte le ricette - in ordine alfabetico',

  ContactTitle: 'Scrivimi',
  ContactFirstName: 'Nome',
  ContactFirstNamePlaceholder: 'Mario',
  ContactLastName: 'Cognome',
  ContactLastNamePlaceholder: 'Rossi',
  ContactEmail: 'E-mail',
  ContactEmailPlaceholder: 'mario.rossi@esempio.it',
  ContactPhone: 'Numero di telefono',
  ContactMessage: 'Come posso aiutarti?',
  ContactMessagePlaceholder: 'Messaggio',
  ContactSubmit: 'Invia',
  ContactToastSuccessTitle: 'Fatto',
  ContactToastSuccessDescription: 'Il tuo messaggio è stato inviato.',
  ContactToastErrorTitle: 'Errore',
  ContactToastErrorDescription: 'Si è verificato un errore.',

  MailConfirmSubject: 'La tua richiesta su barbara-mauz.at',
  MailConfirmTitle: 'La tua richiesta',
  MailConfirmHeading: 'Richiesta di contatto',
  MailConfirmThanks:
    'Grazie di cuore per la tua richiesta. Ti rispondo il prima possibile.',
  MailConfirmLabelName: 'Nome:',
  MailConfirmLabelEmail: 'E-mail:',
  MailConfirmLabelPhone: 'Numero di telefono:',
  MailConfirmLabelMessage: 'Messaggio:',
  MailConfirmQuestions:
    'Hai ancora domande? Scrivimi a {mail} oppure chiamami al {phone}.',
  MailConfirmRights: 'Tutti i diritti riservati. © {year} Barbara Mauz',
  MailConfirmWebsite: 'Sito web',
  MailConfirmImprint: 'Note legali',

  NotFoundTitle: 'Pagina non trovata',
  NotFoundText: 'Questa pagina non esiste.',
  NotFoundBack: 'Torna alla home',

  MapsUnavailable: 'Google Maps non è disponibile',
  MapsEnableCookies: 'Attiva i cookie di analisi'
};

/** English. */
export const messagesEn: Partial<Messages> = {
  NavAbout: 'About me',
  NavCourses: 'Courses & webinars',
  NavRecipes: 'Recipes',
  NavBlog: 'Blog',
  NavContact: 'Contact',
  NavFollowMe: 'Follow me on',
  NavOfficeHeading: 'In the heart of Klagenfurt',
  NavSearch: 'Search',
  LanguageSwitcherLabel: 'Language',

  EyebrowHealthy: 'Healthy',
  EyebrowSimple: 'Simple',
  EyebrowHonest: 'Honest',
  ContactCta: 'Let\u2019s get to know each other',

  HeroTitle:
    'Your <u>life</u>. <br/> Your <u>food</u>. <br/> Perfectly matched.',
  HeroLead:
    'Understand how what you eat shapes your body and your mind – and learn to steer how you feel on purpose.',

  MushroomSectionHeading1: 'Healthy does not have to be complicated.',
  MushroomSectionSubheading1:
    '“Eating well and in balance is the simplest and cheapest way there is to improve your health and your quality of life, and the difference is not small.”',

  PainsSectionHeading1:
    'Do your days leave you <i>without energy</i>?<br/>\nDo you want to finally work <i>with real focus</i>?<br/>\nAre your evenings regularly <i>exhausted and burnt out</i>?<br/>\nWould you like to spend your time <i>more actively and more fully</i>?<br/>',
  PainsSectionHeading2:
    'If you recognise yourself in any of that, the odds are good that a first conversation, with nothing attached, will be worth your while.',
  PainsSectionSubheading1:
    'My goal is not only that you beat your own targets, but that you live actively and fully outside work too. Every day gives you 24 hours. Sleep a healthy 8 and you still have 16 valuable ones left – and every single one of them should be worth living.',
  PainsSectionFreeCall:
    '<u>Free, with nothing attached.<br/> One hour, just for you.</u>',

  SpecialSectionHeading1: 'Every person is one of a kind.',
  SpecialSectionHeading2:
    'Food that fits you gives you more energy and more focus through the day, and that makes room for you and for the people close to you.',

  SweetsSectionHeading2:
    'You love sweets, you enjoy something fried now and then, and giving things up is hard?',
  SweetsSectionSubheading1:
    '<b>What you eat should take what you like into account.</b>\n<br/><br/>\nWhat your partner or your children need matters to your plan as well.\n<br/><br/>\nWhether you travel for work and eat out often, or you would rather cook and prepare your meals at home – we build a plan that fits the way you live.',
  SweetsSectionButton: 'Let’s get to know each other',

  MuffinSectionHeading1:
    'Eating well only lasts if you are comfortable with it.',

  CustomerButton: 'Let’s find out how I can help you',
  customertopheading1: 'My clients',
  customerheading1:
    'You run a business and want to make decisions with a clear head all day?',
  customertext1:
    'We work out together how your body responds to different foods. What should you watch for in a quick lunch? Which eating habits give you energy, and which take it away? Which ingredients make a healthy home-cooked meal possible when you only have 10 minutes?',
  customerheading2:
    'You are a parent and want to win back time for your family?',
  customertext2:
    'What matters is that everyone joins in willingly and that cooking does not take hours. How do you treat yourself properly without breaking the habits that work? The aim is that you still have energy in the evening for doing things, or for homework together.',
  customerheading3:
    'Your work is physical and by the evening there is nothing left for what matters to you?',
  customertext3:
    'What does your body actually benefit from? Where does it take its energy from? We find out which meals not only carry you through the day but improve your health for the long run.',
  customerbottomtext:
    'Everyone gains from more energy and clearer thinking. We raise your quality of life by teaching you to understand your own body better.',

  LastCallSectionHeading2: 'Still have questions?',
  LastCallSectionSubheading1:
    'Perfectly normal. Half an hour of conversation is enough for us to get to know each other and to see whether we would work well together.',
  LastCallButton: 'Let’s get to know each other',
  LastCallImageAlt: 'Barbara',

  RecipeHeroTitle: '<u>Recipes</u>',
  RecipeHeroLead:
    'Understand how what you eat shapes your body and your mind – and learn to steer how you feel on purpose.',
  RecipeLead2: 'What are we having today?',
  RecipesFilterAll: 'All',
  RecipesNewest: 'New recipes',
  RecipesAlphabetical: 'All recipes - sorted alphabetically',

  ContactTitle: 'Get in touch',
  ContactFirstName: 'First name',
  ContactFirstNamePlaceholder: 'Jane',
  ContactLastName: 'Last name',
  ContactLastNamePlaceholder: 'Doe',
  ContactEmail: 'Email',
  ContactEmailPlaceholder: 'jane.doe@example.com',
  ContactPhone: 'Phone number',
  ContactMessage: 'How can I help you?',
  ContactMessagePlaceholder: 'Message',
  ContactSubmit: 'Send',
  ContactToastSuccessTitle: 'Sent',
  ContactToastSuccessDescription: 'Your message has been sent.',
  ContactToastErrorTitle: 'Error',
  ContactToastErrorDescription: 'Something went wrong.',

  MailConfirmSubject: 'Your enquiry on barbara-mauz.at',
  MailConfirmTitle: 'Your enquiry',
  MailConfirmHeading: 'Contact enquiry',
  MailConfirmThanks:
    'Thank you for getting in touch. I will come back to you as soon as I can.',
  MailConfirmLabelName: 'Name:',
  MailConfirmLabelEmail: 'Email:',
  MailConfirmLabelPhone: 'Phone number:',
  MailConfirmLabelMessage: 'Message:',
  MailConfirmQuestions:
    'Any more questions? Write to me at {mail} or call me on {phone}.',
  MailConfirmRights: 'All rights reserved. © {year} Barbara Mauz',
  MailConfirmWebsite: 'Website',
  MailConfirmImprint: 'Imprint',

  NotFoundTitle: 'Page not found',
  NotFoundText: 'This page does not exist.',
  NotFoundBack: 'Back to the home page',

  MapsUnavailable: 'Google Maps is unavailable',
  MapsEnableCookies: 'Enable analytics cookies'
};

const catalogues: Record<string, Partial<Messages>> = {
  de: messagesDe,
  sl: messagesSl,
  it: messagesIt,
  en: messagesEn
};

/**
 * The catalogue for a locale, with German underneath it.
 *
 * react-intl already falls back to `defaultMessage` for a missing key, but only
 * when the component names one. Merging here means a half-translated locale
 * still renders German rather than the key, wherever the string comes from.
 */
export const getMessages = (locale: string): Record<string, string> => {
  const base = locale.split(/[-_]/)[0]?.toLowerCase() ?? defaultLocale;

  return { ...messagesDe, ...(catalogues[base] ?? {}) } as Record<
    string,
    string
  >;
};
