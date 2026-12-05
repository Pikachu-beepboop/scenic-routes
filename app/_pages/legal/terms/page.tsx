import LegalLayout from "../LegalLayout";
import { pageMetadata } from "../../../../lib/seo";

export const metadata = pageMetadata({
  title: "Nutzungsbedingungen",
  description:
    "Nutzungsbedingungen von Scenic Routes – Regeln für die Nutzung der Website und deines Kontos.",
  path: "/legal/terms",
  // Nur auf Deutsch: Canonical unter allen Präfixen auf /de/legal/…, keine hreflang (Issue #40).
  lang: "de",
  legal: true,
});

export default function TermsOfUsePage() {
  return (
    <LegalLayout title="Nutzungsbedingungen" updated="November 2026">
      <h2>1. Anbieter und Geltungsbereich</h2>
      <p>
        Diese Nutzungsbedingungen gelten für die Nutzung der Website und der darüber angebotenen Funktionen
        von „Explore Scenic Routes“.
      </p>
      <p>Anbieter ist:</p>
      <p>
        Lavr Anichin<br />
        Hornschuchpromenade 43<br />
        90762 Fürth<br />
        Deutschland
      </p>
      <p>
        E-Mail: <span className="lp-fill">contact@explorescenicroutes.com</span>
      </p>
      <p>Nachfolgend wird der Anbieter als „Explore Scenic Routes“, „Anbieter“, „wir“ oder „uns“ bezeichnet.</p>
      <p>
        Diese Nutzungsbedingungen regeln das Nutzungsverhältnis zwischen dem Anbieter und den Besuchern
        beziehungsweise registrierten Nutzern der Website.
      </p>
      <p>
        Abweichende Bedingungen der Nutzer gelten nur, wenn der Anbieter ihrer Geltung ausdrücklich in
        Textform zugestimmt hat.
      </p>

      <h2>2. Gegenstand des Angebots</h2>
      <p>
        Explore Scenic Routes ist eine digitale Plattform zur Entdeckung, Darstellung und persönlichen
        Planung landschaftlich interessanter Fahrstrecken.
      </p>
      <p>Die Website kann insbesondere folgende Funktionen bereitstellen:</p>
      <ul>
        <li>Anzeige von Informationen über landschaftlich interessante Routen;</li>
        <li>Darstellung von Start- und Endpunkten;</li>
        <li>Angaben zu Entfernung und geschätzter Fahrzeit;</li>
        <li>Darstellung möglicher Sehenswürdigkeiten und Zwischenziele;</li>
        <li>Einbindung oder Verlinkung von Kartendiensten;</li>
        <li>Erstellung eines persönlichen Benutzerkontos;</li>
        <li>Speicherung ausgewählter Routen;</li>
        <li>Verwaltung gespeicherter Routen im Bereich „My Trips“;</li>
        <li>Planung eigener Reisen mit Zwischenstopps im Reiseplaner;</li>
        <li>Anzeige abgeschlossener Routen im persönlichen Traveller Pass;</li>
        <li>Gestaltung eines Profils mit frei wählbaren Angaben und einem vorgegebenen Avatar.</li>
      </ul>
      <p>
        Der konkrete Funktionsumfang kann abhängig von Gerät, Standort, technischer Verfügbarkeit und
        Entwicklungsstand variieren.
      </p>
      <p>Sofern nicht ausdrücklich anders angegeben, wird Explore Scenic Routes derzeit kostenlos bereitgestellt.</p>

      <h2>3. Keine Reise-, Verkehrs- oder Sicherheitsberatung</h2>
      <p>
        Die auf Explore Scenic Routes bereitgestellten Routen, Beschreibungen, Entfernungen, Fahrzeiten,
        Karten, Bilder, Hinweise und Empfehlungen dienen ausschließlich der allgemeinen Information und
        Inspiration.
      </p>
      <p>
        Sie stellen insbesondere keine verbindliche Routen- oder Navigationsanweisung und keine Reise-,
        Verkehrs-, Sicherheits-, Wetter- oder Rechtsberatung dar. Eine Gewähr für die Befahrbarkeit einer
        Strecke, für bestimmte Fahrzeiten oder für ein bestimmtes Reiseerlebnis wird nicht übernommen.
      </p>
      <p>
        Straßenverläufe, Verkehrsregelungen, Grenzbestimmungen, Zufahrtsbeschränkungen, Mautregelungen,
        Umweltzonen, saisonale Sperrungen und Wetterbedingungen können sich jederzeit ändern. Gleiches gilt
        für Öffnungszeiten, Eintrittspreise und die Erreichbarkeit von Sehenswürdigkeiten.
      </p>
      <p>Nutzer sind dafür verantwortlich, vor und während einer Fahrt insbesondere zu prüfen:</p>
      <ul>
        <li>aktuelle Straßen- und Verkehrsverhältnisse;</li>
        <li>Straßensperrungen und Umleitungen;</li>
        <li>Wetter- und Gefahrenmeldungen;</li>
        <li>lokale Verkehrsregeln;</li>
        <li>Maut-, Vignetten- und Zufahrtsbestimmungen;</li>
        <li>Grenz-, Einreise- und Fahrzeugbestimmungen;</li>
        <li>notwendige Genehmigungen;</li>
        <li>Anforderungen an Fahrzeugausrüstung und Bereifung;</li>
        <li>Eignung des Fahrzeugs für die ausgewählte Strecke.</li>
      </ul>
      <p>
        Hinweise und Anordnungen von Behörden, Polizei, Rettungsdiensten, Straßenbetreibern und anderen
        zuständigen Stellen haben stets Vorrang vor den auf Explore Scenic Routes dargestellten
        Informationen.
      </p>

      <h2>4. Verkehrssicherheit und Verhalten während der Fahrt</h2>
      <p>
        Die Nutzung von Explore Scenic Routes entbindet den Fahrer nicht von seiner persönlichen
        Verantwortung für die sichere Führung des Fahrzeugs.
      </p>
      <p>
        Die Website darf während der Fahrt nur verwendet werden, wenn dies nach den geltenden gesetzlichen
        Vorschriften zulässig ist und keine Ablenkung vom Straßenverkehr verursacht. Der Fahrer darf
        Eingaben und Bedienhandlungen nur vor Fahrtbeginn, im ordnungsgemäß abgestellten Fahrzeug oder durch
        eine mitfahrende Person vornehmen.
      </p>
      <p>Nutzer müssen jederzeit:</p>
      <ul>
        <li>die geltenden Verkehrsregeln beachten;</li>
        <li>ihre Geschwindigkeit an Verkehrs-, Straßen- und Wetterverhältnisse anpassen;</li>
        <li>behördliche Sperrungen und Beschränkungen befolgen;</li>
        <li>Rücksicht auf andere Verkehrsteilnehmer, Anwohner, Tiere und die Umwelt nehmen;</li>
        <li>das Fahrzeug in einem verkehrssicheren Zustand halten;</li>
        <li>ihre persönliche Fahrerfahrung und körperliche Verfassung berücksichtigen.</li>
      </ul>
      <p>
        Explore Scenic Routes fordert weder zu Geschwindigkeitsüberschreitungen noch zu Straßenrennen,
        riskanten Fahrmanövern oder sonstigen Verkehrsverstößen auf. Die dargestellten Routen sind
        ausschließlich für eine legale und verantwortungsbewusste Nutzung vorgesehen.
      </p>

      <h2>5. Registrierung und Vertragsschluss</h2>
      <p>Bestimmte Funktionen können nur mit einem Benutzerkonto verwendet werden.</p>
      <p>Das Nutzungsverhältnis kommt zustande, wenn der Nutzer:</p>
      <ul>
        <li>die erforderlichen Registrierungsdaten eingibt,</li>
        <li>diesen Nutzungsbedingungen zustimmt,</li>
        <li>die Datenschutzerklärung zur Kenntnis nimmt,</li>
        <li>gegebenenfalls seine E-Mail-Adresse bestätigt und</li>
        <li>das Benutzerkonto anschließend freigeschaltet wird.</li>
      </ul>
      <p>Ein Anspruch auf Registrierung oder Freischaltung eines Benutzerkontos besteht nicht.</p>
      <p>
        Die bei der Registrierung angegebenen Informationen müssen vollständig und zutreffend sein.
        Änderungen relevanter Kontaktdaten sind vom Nutzer innerhalb seines Benutzerkontos zu aktualisieren.
      </p>

      <h2>6. Mindestalter</h2>
      <p>Die öffentlich zugänglichen Inhalte können grundsätzlich ohne Benutzerkonto angesehen werden.</p>
      <p>Für die selbstständige Erstellung eines Benutzerkontos müssen Nutzer mindestens 16 Jahre alt sein.</p>
      <p>
        Nutzer, die noch nicht volljährig sind, dürfen ein Benutzerkonto nur erstellen, wenn die
        erforderliche Zustimmung ihrer gesetzlichen Vertreter vorliegt. Mit der Registrierung bestätigen
        minderjährige Nutzer, dass diese Zustimmung vorliegt.
      </p>
      <p>
        Sollte festgestellt werden, dass ein Benutzerkonto entgegen diesen Voraussetzungen erstellt wurde,
        kann es gesperrt oder gelöscht werden.
      </p>

      <h2>7. Anmeldung mit E-Mail und Passwort</h2>
      <p>Nutzer können sich mit einer E-Mail-Adresse und einem selbst gewählten Passwort registrieren.</p>
      <p>
        Das Passwort muss ausreichend sicher gewählt und geheim gehalten werden. Es darf nicht an andere
        Personen weitergegeben oder für andere Nutzer zugänglich gemacht werden.
      </p>
      <p>Bei Anhaltspunkten für einen unbefugten Zugriff muss der Nutzer unverzüglich:</p>
      <ul>
        <li>das Passwort ändern;</li>
        <li>den Anbieter informieren;</li>
        <li>gegebenenfalls weitere betroffene Zugangsdaten absichern.</li>
      </ul>
      <p>
        Nutzer sind nicht berechtigt, Benutzerkonten anderer Personen zu verwenden oder anderen Personen die
        Nutzung ihres eigenen Kontos zu gestatten, sofern dies nicht ausdrücklich freigegeben wurde.
      </p>

      <h2>8. Anmeldung mit Google</h2>
      <p>Alternativ kann eine Anmeldung über „Mit Google anmelden“ angeboten werden.</p>
      <p>
        Für die Authentifizierung über Google gelten ergänzend die Bedingungen und Datenschutzbestimmungen
        von Google. Explore Scenic Routes hat keinen Einfluss auf die Verfügbarkeit des Google-Kontos oder
        des Google-Anmeldedienstes.
      </p>
      <p>
        Eine Sperrung, Löschung oder technische Störung des Google-Kontos kann dazu führen, dass die
        Anmeldung bei Explore Scenic Routes nicht mehr möglich ist.
      </p>
      <p>
        Nutzer sind dafür verantwortlich, alternative Zugangsmöglichkeiten rechtzeitig einzurichten, sofern
        diese angeboten werden.
      </p>

      <h2>9. Persönliches Benutzerkonto</h2>
      <p>Das Benutzerkonto ist persönlich und grundsätzlich nicht übertragbar.</p>
      <p>Nutzer dürfen insbesondere nicht:</p>
      <ul>
        <li>falsche Identitäten verwenden;</li>
        <li>sich als eine andere Person ausgeben;</li>
        <li>fremde E-Mail-Adressen ohne Berechtigung verwenden;</li>
        <li>Benutzerkonten automatisiert erstellen;</li>
        <li>Sicherheitsmaßnahmen umgehen;</li>
        <li>unbefugt auf fremde Konten zugreifen;</li>
        <li>Zugangsdaten verkaufen oder anderweitig übertragen.</li>
      </ul>
      <p>
        Der Nutzer ist für die über sein Konto vorgenommenen Handlungen verantwortlich, soweit er diese
        selbst vorgenommen oder schuldhaft ermöglicht hat.
      </p>

      <h2>10. Profilangaben und Nutzerinhalte</h2>
      <p>
        Nutzer können in ihrem Profil freiwillig Angaben wie Anzeigename, Benutzername, Land, Stadt und einen
        kurzen Text über sich hinterlegen sowie einen der bereitgestellten Avatare auswählen. Das Hochladen
        eigener Bilder ist nicht vorgesehen.
      </p>
      <p>
        Nutzer sind für die von ihnen eingegebenen Inhalte selbst verantwortlich. Unzulässig sind
        insbesondere Inhalte, die Rechte Dritter verletzen oder rechtswidrig, beleidigend, diskriminierend,
        pornografisch oder gewaltverherrlichend sind. Benutzernamen dürfen nicht den Eindruck erwecken, es
        handle sich um eine andere Person, eine Marke oder um Explore Scenic Routes selbst.
      </p>
      <p>
        Soweit Nutzer Inhalte eingeben, räumen sie Explore Scenic Routes für die Dauer ihrer Speicherung ein
        einfaches, nicht übertragbares und unentgeltliches Recht ein, diese ausschließlich zur Bereitstellung
        der jeweiligen Funktion zu speichern, technisch zu verarbeiten und anzuzeigen. Das Recht erlischt
        mit der Löschung der Inhalte bzw. des Benutzerkontos.
      </p>

      <h2>11. Gespeicherte Routen, Reiseplanung und Traveller Pass</h2>
      <p>
        Registrierte Nutzer können Routen speichern, ihrem persönlichen Bereich „My Trips“ hinzufügen und
        mit dem Reiseplaner eigene Reisen mit Zwischenstopps zusammenstellen.
      </p>
      <p>Die Speicherung einer Route bedeutet nicht, dass:</p>
      <ul>
        <li>die Route dauerhaft auf Explore Scenic Routes verfügbar bleibt;</li>
        <li>die Route zu einem späteren Zeitpunkt befahrbar ist;</li>
        <li>sämtliche Angaben unverändert bleiben;</li>
        <li>Explore Scenic Routes eine Buchung oder Reservierung vornimmt;</li>
        <li>ein Anspruch auf Durchführung oder Verfügbarkeit der Reise entsteht.</li>
      </ul>
      <p>Nutzer können gespeicherte Routen jederzeit selbst entfernen.</p>
      <p>
        Explore Scenic Routes ist kein dauerhafter Datensicherungs- oder Archivierungsdienst. Nutzer sollten
        wichtige Reiseinformationen zusätzlich selbst speichern und vor Fahrtbeginn anhand aktueller und
        verlässlicher Quellen überprüfen.
      </p>
      <p>
        Der Traveller Pass zeigt die abgeschlossenen Routen eines Nutzers in Form von Stempeln an. Er dient
        ausschließlich der persönlichen Übersicht; Stempel haben keinen Geldwert, sind nicht übertragbar und
        begründen keine Ansprüche gegenüber Explore Scenic Routes oder Dritten.
      </p>

      <h2>12. Zulässige Nutzung</h2>
      <p>
        Explore Scenic Routes darf ausschließlich im Rahmen dieser Nutzungsbedingungen und der geltenden
        Gesetze verwendet werden.
      </p>
      <p>Untersagt sind insbesondere:</p>
      <ul>
        <li>rechtswidrige oder betrügerische Handlungen;</li>
        <li>Manipulation oder Störung der Website;</li>
        <li>Umgehung von Sicherheits- oder Zugriffsbeschränkungen;</li>
        <li>unbefugter Zugriff auf Daten, Konten oder Systeme;</li>
        <li>Verbreitung von Schadsoftware;</li>
        <li>automatisiertes Auslesen, Scraping oder systematisches Kopieren von Inhalten ohne Erlaubnis;</li>
        <li>Verwendung automatisierter Bots ohne vorherige Zustimmung;</li>
        <li>übermäßige Belastung der technischen Infrastruktur;</li>
        <li>Nutzung fremder Kennzeichen, Logos, Bilder oder Texte ohne Berechtigung;</li>
        <li>Vervielfältigung oder Weiterverwendung wesentlicher Datenbestände;</li>
        <li>kommerzieller Weiterverkauf der bereitgestellten Inhalte;</li>
        <li>Verwendung der Plattform zur Planung oder Durchführung illegaler Straßenrennen;</li>
        <li>Aufruf zu gefährlichem oder rechtswidrigem Verhalten.</li>
      </ul>
      <p>
        Zwingende gesetzliche Rechte, insbesondere gesetzlich erlaubte Handlungen zur Herstellung der
        Interoperabilität, bleiben unberührt.
      </p>

      <h2>13. Karten und externe Dienste</h2>
      <p>
        Explore Scenic Routes kann Karten und Funktionen von Google Maps sowie Links zu externen
        Kartendiensten verwenden.
      </p>
      <p>
        Kartendarstellungen, Routenführungen, Entfernungen und Fahrzeitberechnungen externer Anbieter werden
        von diesen eigenverantwortlich bereitgestellt. Für deren Nutzung können zusätzliche Nutzungs- und
        Datenschutzbedingungen gelten.
      </p>
      <p>
        Explore Scenic Routes übernimmt externe Kartenangaben nicht als eigene verbindliche Angaben. Nutzer
        müssen die vorgeschlagene Streckenführung eigenständig überprüfen.
      </p>
      <p>Beim Aufruf eines externen Links verlassen Nutzer den Verantwortungsbereich von Explore Scenic Routes.</p>

      <h2>14. Rechte an Explore Scenic Routes</h2>
      <p>
        Soweit nicht anders gekennzeichnet, sind die Website, ihr Design, ihre Datenbankstruktur, Texte,
        Beschreibungen, Grafiken, Logos und sonstigen Inhalte rechtlich geschützt.
      </p>
      <p>
        Die bloße Nutzung der Website überträgt keine Eigentums-, Marken-, Urheber- oder sonstigen
        Schutzrechte.
      </p>
      <p>
        Nutzer erhalten ein einfaches, nicht ausschließliches, nicht übertragbares und widerrufliches Recht,
        Explore Scenic Routes für persönliche und rechtmäßige Zwecke im Rahmen dieser Nutzungsbedingungen zu
        verwenden.
      </p>
      <p>Das Herunterladen, Kopieren oder Weiterverwenden von Inhalten ist nur zulässig, soweit:</p>
      <ul>
        <li>dies durch eine ausdrücklich bereitgestellte Funktion ermöglicht wird;</li>
        <li>der Anbieter vorher zugestimmt hat oder</li>
        <li>eine gesetzliche Erlaubnis besteht.</li>
      </ul>
      <p>Rechte an Inhalten Dritter verbleiben bei den jeweiligen Rechteinhabern.</p>

      <h2>15. Verfügbarkeit und technische Störungen</h2>
      <p>
        Wir bemühen uns um eine zuverlässige Bereitstellung der Website. Eine ununterbrochene und
        fehlerfreie Verfügbarkeit kann jedoch nicht zugesichert werden.
      </p>
      <p>Vorübergehende Einschränkungen können insbesondere entstehen durch:</p>
      <ul>
        <li>Wartungsarbeiten;</li>
        <li>Sicherheitsupdates;</li>
        <li>technische Störungen;</li>
        <li>Ausfälle externer Dienstleister;</li>
        <li>Netzwerk- und Kommunikationsprobleme;</li>
        <li>höhere Gewalt;</li>
        <li>Maßnahmen zur Abwehr von Angriffen oder Missbrauch.</li>
      </ul>
      <p>
        Geplante Wartungsarbeiten werden nach Möglichkeit so durchgeführt, dass Beeinträchtigungen gering
        bleiben.
      </p>
      <p>
        Zwingende gesetzliche Ansprüche im Zusammenhang mit der Bereitstellung digitaler Produkte und
        Dienstleistungen bleiben unberührt.
      </p>

      <h2>16. Änderungen des Angebots</h2>
      <p>
        Explore Scenic Routes darf Funktionen weiterentwickeln, ergänzen oder verändern, wenn hierfür ein
        sachlicher Grund besteht und die Änderung für die Nutzer zumutbar ist.
      </p>
      <p>Sachliche Gründe können insbesondere sein:</p>
      <ul>
        <li>technische Weiterentwicklungen;</li>
        <li>Sicherheitsanforderungen;</li>
        <li>gesetzliche Änderungen;</li>
        <li>Maßnahmen zur Missbrauchsabwehr;</li>
        <li>Anpassungen externer Dienste;</li>
        <li>Verbesserung der Bedienbarkeit;</li>
        <li>Beseitigung von Fehlern;</li>
        <li>Weiterentwicklung des Plattformkonzepts.</li>
      </ul>
      <p>
        Wesentliche Funktionen eines bestehenden Nutzungsverhältnisses werden nicht ohne angemessene
        Berücksichtigung der Nutzerinteressen entfernt oder erheblich eingeschränkt.
      </p>
      <p>Zwingende Verbraucherrechte bleiben unberührt.</p>

      <h2>17. Sperrung und Löschung durch den Anbieter</h2>
      <p>
        Explore Scenic Routes kann Inhalte entfernen, Funktionen beschränken oder Benutzerkonten
        vorübergehend sperren, wenn konkrete Anhaltspunkte dafür bestehen, dass:
      </p>
      <ul>
        <li>diese Nutzungsbedingungen verletzt wurden;</li>
        <li>gesetzliche Vorschriften verletzt wurden;</li>
        <li>Rechte Dritter beeinträchtigt werden;</li>
        <li>das Konto missbräuchlich verwendet wird;</li>
        <li>eine Gefahr für die Sicherheit der Plattform oder anderer Nutzer besteht;</li>
        <li>falsche Angaben bei der Registrierung gemacht wurden.</li>
      </ul>
      <p>
        Bei weniger schwerwiegenden Verstößen soll dem Nutzer grundsätzlich Gelegenheit gegeben werden, den
        Verstoß zu beenden oder Stellung zu nehmen.
      </p>
      <p>Eine sofortige Sperrung oder Löschung ist zulässig, wenn:</p>
      <ul>
        <li>ein schwerwiegender Verstoß vorliegt;</li>
        <li>eine akute Sicherheitsgefahr besteht;</li>
        <li>eine gesetzliche oder behördliche Verpflichtung besteht;</li>
        <li>eine Fortsetzung des Nutzungsverhältnisses unzumutbar ist.</li>
      </ul>
      <p>Die Maßnahme muss unter Berücksichtigung der Art, Schwere und Dauer des Verstoßes verhältnismäßig sein.</p>

      <h2>18. Laufzeit und Beendigung</h2>
      <p>Das Nutzungsverhältnis wird auf unbestimmte Zeit geschlossen.</p>
      <p>
        Nutzer können das Nutzungsverhältnis jederzeit beenden, indem sie ihr Benutzerkonto über die
        bereitgestellte Funktion löschen.
      </p>
      <p>
        Explore Scenic Routes kann das kostenlose Nutzungsverhältnis mit einer Frist von 30 Tagen in
        Textform ordentlich kündigen, soweit dem keine zwingenden gesetzlichen Vorschriften entgegenstehen.
      </p>
      <p>Das Recht beider Parteien zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.</p>
      <p>
        Nach Beendigung des Nutzungsverhältnisses werden die personenbezogenen Daten entsprechend der
        Datenschutzerklärung und der gesetzlichen Vorgaben gelöscht. Gesetzliche Aufbewahrungspflichten und
        die Speicherung zur Verteidigung von Rechtsansprüchen bleiben unberührt.
      </p>

      <h2>19. Haftung des Anbieters</h2>
      <p>Explore Scenic Routes haftet unbeschränkt:</p>
      <ul>
        <li>bei Vorsatz und grober Fahrlässigkeit;</li>
        <li>bei schuldhafter Verletzung des Lebens, des Körpers oder der Gesundheit;</li>
        <li>nach den Vorschriften des Produkthaftungsgesetzes;</li>
        <li>im Umfang einer ausdrücklich übernommenen Garantie;</li>
        <li>in sonstigen Fällen, in denen eine Haftung gesetzlich nicht ausgeschlossen oder beschränkt werden darf.</li>
      </ul>
      <p>
        Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht ist die Haftung auf den
        vorhersehbaren, vertragstypischen Schaden begrenzt. Wesentliche Vertragspflichten sind Pflichten,
        deren Erfüllung die ordnungsgemäße Durchführung des Nutzungsverhältnisses überhaupt erst ermöglicht
        und auf deren Einhaltung Nutzer regelmäßig vertrauen dürfen.
      </p>
      <p>
        Im Übrigen ist die Haftung für leicht fahrlässig verursachte Schäden ausgeschlossen, soweit dies
        gesetzlich zulässig ist.
      </p>
      <p>
        Diese Haftungsregelungen gelten ebenfalls zugunsten der gesetzlichen Vertreter, Erfüllungsgehilfen
        und sonstigen Personen, deren Verhalten dem Anbieter zugerechnet wird.
      </p>

      <h2>20. Verantwortung der Nutzer</h2>
      <p>
        Nutzer haften nach den gesetzlichen Vorschriften für Schäden, die sie durch eine schuldhafte
        Verletzung dieser Nutzungsbedingungen oder geltender Gesetze verursachen.
      </p>
      <p>
        Eine Haftung besteht insbesondere, wenn ein Nutzer ohne Berechtigung fremde Bilder oder Inhalte
        hochlädt oder technische Schutzmaßnahmen vorsätzlich umgeht.
      </p>
      <p>Eine verschuldensunabhängige Verpflichtung zur Freistellung besteht nicht.</p>

      <h2>21. Datenschutz</h2>
      <p>
        Informationen über die Verarbeitung personenbezogener Daten befinden sich in der gesonderten
        Datenschutzerklärung.
      </p>
      <p>
        Die Datenschutzerklärung ist nicht Bestandteil dieser Nutzungsbedingungen und stellt keine
        Einwilligung in optionale Datenverarbeitungen dar.
      </p>

      <h2>22. Änderungen dieser Nutzungsbedingungen</h2>
      <p>Diese Nutzungsbedingungen können geändert werden, wenn:</p>
      <ul>
        <li>gesetzliche oder behördliche Anforderungen dies erforderlich machen;</li>
        <li>Sicherheitsrisiken beseitigt werden müssen;</li>
        <li>neue Funktionen eingeführt werden;</li>
        <li>bestehende Funktionen wesentlich verändert werden;</li>
        <li>redaktionelle Klarstellungen erforderlich sind.</li>
      </ul>
      <p>Über wesentliche Änderungen werden registrierte Nutzer rechtzeitig in Textform informiert.</p>
      <p>
        Änderungen, die das vertragliche Gleichgewicht wesentlich beeinflussen oder die Nutzer erheblich
        benachteiligen können, werden nur mit ausdrücklicher Zustimmung des Nutzers wirksam, soweit keine
        andere gesetzliche Grundlage besteht.
      </p>
      <p>
        Wenn ein Nutzer einer zustimmungsbedürftigen Änderung nicht zustimmt, kann er das Nutzungsverhältnis
        vor Inkrafttreten der Änderung beenden.
      </p>

      <h2>23. Anwendbares Recht</h2>
      <p>Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts.</p>
      <p>
        Wenn der Nutzer Verbraucher ist und seinen gewöhnlichen Aufenthalt in einem anderen Staat hat,
        bleiben zwingende Verbraucherschutzvorschriften dieses Staates unberührt.
      </p>

      <h2>24. Gerichtsstand</h2>
      <p>Für Verbraucher gelten die gesetzlichen Gerichtsstandsregelungen.</p>
      <p>
        Ist der Nutzer Kaufmann, eine juristische Person des öffentlichen Rechts oder ein
        öffentlich-rechtliches Sondervermögen, ist – soweit gesetzlich zulässig – der Sitz des Anbieters
        ausschließlicher Gerichtsstand.
      </p>

      <h2>25. Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>26. Schlussbestimmungen</h2>
      <p>
        Sollten einzelne Bestimmungen dieser Nutzungsbedingungen ganz oder teilweise unwirksam sein oder
        werden, bleiben die übrigen Bestimmungen wirksam.
      </p>
      <p>
        An die Stelle der unwirksamen Bestimmung treten die gesetzlichen Vorschriften. Entsprechendes gilt
        für unbeabsichtigte Regelungslücken.
      </p>
    </LegalLayout>
  );
}