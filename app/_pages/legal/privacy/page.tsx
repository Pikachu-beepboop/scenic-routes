import LegalLayout from "../LegalLayout";
import { pageMetadata } from "../../../../lib/seo";

export const metadata = pageMetadata({
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung von Scenic Routes – welche Daten wir verarbeiten, wofür und welche Rechte du hast.",
  path: "/legal/privacy",
  // Nur auf Deutsch: Canonical unter allen Präfixen auf /de/legal/…, keine hreflang (Issue #40).
  lang: "de",
  legal: true,
});

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Datenschutzerklärung" updated="November 2026">
      <p>
        Mit dieser Datenschutzerklärung informieren wir Sie gemäß Art. 13 und 14 der
        Datenschutz-Grundverordnung darüber, welche personenbezogenen Daten wir bei der Nutzung der Website
        „Explore Scenic Routes“ verarbeiten, zu welchen Zwecken und auf welcher Rechtsgrundlage dies
        geschieht und welche Rechte Ihnen zustehen.
      </p>

      {/* ------------------------------------------------------------------ 1 */}
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlicher im Sinne von Art. 4 Nr. 7 der Datenschutz-Grundverordnung ist:
      </p>
      <p>
        Lavr Anichin<br />
        Hornschuchpromenade 43<br />
        90762 Fürth<br />
        Deutschland
      </p>
      <p>
        E-Mail: <span className="lp-fill">contact@explorescenicroutes.com</span>
      </p>
      <p>
        Der Verantwortliche betreibt die Website „Explore Scenic Routes“ als natürliche Person. Ein
        Datenschutzbeauftragter ist nicht benannt, da hierzu keine gesetzliche Verpflichtung besteht. Bei
        Fragen zum Datenschutz wenden Sie sich bitte unmittelbar an die oben genannte E-Mail-Adresse.
      </p>

      {/* ------------------------------------------------------------------ 2 */}
      <h2>2. Grundsätze der Datenverarbeitung</h2>
      <p>
        Personenbezogene Daten sind alle Informationen, die sich auf eine identifizierte oder
        identifizierbare natürliche Person beziehen – etwa Name, E-Mail-Adresse, IP-Adresse,
        Benutzerkennung oder die Angabe, welche Routen Sie gespeichert haben.
      </p>
      <p>
        Wir verarbeiten personenbezogene Daten nur, soweit dies für die Bereitstellung einer
        funktionsfähigen Website, unserer Inhalte und der von Ihnen gewünschten Funktionen erforderlich ist
        oder Sie eingewilligt haben. Maßgeblich sind insbesondere die Datenschutz-Grundverordnung
        („DSGVO“), das Bundesdatenschutzgesetz („BDSG“) und das
        Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz („TDDDG“).
      </p>
      <p>
        Wir verkaufen keine personenbezogenen Daten, setzen keine Werbe- oder Analysedienste ein und
        erstellen keine Nutzerprofile zu Werbezwecken.
      </p>

      {/* ------------------------------------------------------------------ 3 */}
      <h2>3. Rechtsgrundlagen</h2>
      <p>Wir stützen die Verarbeitung personenbezogener Daten auf folgende Rechtsgrundlagen:</p>
      <ul>
        <li>Art. 6 Abs. 1 Buchst. a DSGVO, soweit Sie in die Verarbeitung eingewilligt haben;</li>
        <li>
          Art. 6 Abs. 1 Buchst. b DSGVO, soweit die Verarbeitung zur Erfüllung des Nutzungsvertrags oder zur
          Durchführung vorvertraglicher Maßnahmen erforderlich ist;
        </li>
        <li>
          Art. 6 Abs. 1 Buchst. c DSGVO, soweit die Verarbeitung zur Erfüllung einer rechtlichen
          Verpflichtung erforderlich ist;
        </li>
        <li>
          Art. 6 Abs. 1 Buchst. f DSGVO, soweit die Verarbeitung zur Wahrung unserer berechtigten Interessen
          oder derjenigen Dritter erforderlich ist und Ihre Interessen, Grundrechte und Grundfreiheiten nicht
          überwiegen.
        </li>
      </ul>
      <p>
        Werden Informationen in Ihrem Endgerät gespeichert oder aus diesem ausgelesen, geschieht dies
        entweder auf Grundlage Ihrer Einwilligung nach § 25 Abs. 1 TDDDG oder – soweit dies für die
        Bereitstellung eines von Ihnen ausdrücklich gewünschten Dienstes unbedingt erforderlich ist – auf
        Grundlage von § 25 Abs. 2 Nr. 2 TDDDG.
      </p>

      {/* ------------------------------------------------------------------ 4 */}
      <h2>4. Bereitstellung der Website</h2>

      <p><strong>4.1 Hosting über Cloudflare Pages</strong></p>
      <p>Die Website wird über den Dienst Cloudflare Pages bereitgestellt. Anbieter ist:</p>
      <p>
        Cloudflare, Inc.<br />
        101 Townsend Street<br />
        San Francisco, CA 94107<br />
        USA
      </p>
      <p>
        Cloudflare liefert die Website über ein weltweites Servernetz aus und schützt sie vor Überlastung
        und Angriffen. Bei jedem Aufruf werden dabei insbesondere folgende Daten verarbeitet:
      </p>
      <ul>
        <li>IP-Adresse des anfragenden Endgeräts;</li>
        <li>Datum und Uhrzeit des Zugriffs;</li>
        <li>aufgerufene Seite oder Datei;</li>
        <li>übertragene Datenmenge und HTTP-Statuscode;</li>
        <li>Referrer-URL;</li>
        <li>Browsertyp, Browserversion und Betriebssystem;</li>
        <li>technische Fehler- und Sicherheitsinformationen.</li>
      </ul>
      <p>
        Diese Verarbeitung ist erforderlich, um die Website auszuliefern, ihre Stabilität und Sicherheit zu
        gewährleisten, Fehler zu erkennen und missbräuchliche Zugriffe abzuwehren. Rechtsgrundlage ist
        Art. 6 Abs. 1 Buchst. f DSGVO; unser berechtigtes Interesse liegt im sicheren und störungsfreien
        Betrieb der Website.
      </p>
      <p>
        Cloudflare verarbeitet die Daten in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags
        (Data Processing Addendum). Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert; eine
        Verarbeitung in den USA ist möglich (siehe Abschnitt 13). Die Protokolldaten werden gelöscht, sobald
        sie für die genannten Zwecke nicht mehr erforderlich sind, sofern ihre weitere Aufbewahrung nicht
        zur Aufklärung eines Sicherheitsvorfalls oder aufgrund einer gesetzlichen Pflicht geboten ist.
      </p>

      <p><strong>4.2 Domain und DNS über DomainFactory</strong></p>
      <p>Die Domain dieser Website wird verwaltet von:</p>
      <p>
        DomainFactory GmbH<br />
        c/o WeWork<br />
        Neuturmstraße 5<br />
        80331 München<br />
        Deutschland
      </p>
      <p>
        DomainFactory stellt die Domain- und DNS-Infrastruktur bereit. Bei der Auflösung des Domainnamens
        können Verbindungsdaten – insbesondere die IP-Adresse des anfragenden Systems – verarbeitet werden.
        Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO; unser berechtigtes Interesse liegt in der
        zuverlässigen Erreichbarkeit der Website.
      </p>

      <p><strong>4.3 Schriftarten und Kartengrundlagen</strong></p>
      <p>
        Die auf der Website verwendeten Schriftarten sowie die Geodaten der Weltkarte werden von unserem
        eigenen Server ausgeliefert. Beim Aufruf der Website wird hierfür keine Verbindung zu Google Fonts
        oder zu externen Content-Delivery-Netzwerken hergestellt.
      </p>

      {/* ------------------------------------------------------------------ 5 */}
      <h2>5. Datenbank, Authentifizierung und Dateispeicher (Supabase)</h2>
      <p>
        Für Datenbank, Benutzerverwaltung, Anmeldung und Dateispeicher setzen wir Supabase ein, einen Dienst
        der Supabase, Inc. <span className="lp-fill">[Anschrift laut Supabase-DPA eintragen]</span>.
      </p>
      <p>
        Unser Supabase-Projekt wird in der Region Irland (EU) betrieben; die Datenbank und die gespeicherten
        Dateien liegen dort. Eine Verarbeitung außerhalb des Europäischen Wirtschaftsraums – etwa durch
        Unterauftragsverarbeiter für Support, Sicherheit oder E-Mail-Versand – lässt sich dennoch nicht
        vollständig ausschließen; zu den Garantien siehe Abschnitt 13.
      </p>
      <p>Über Supabase werden insbesondere verarbeitet:</p>
      <ul>
        <li>E-Mail-Adresse und interne Benutzerkennung;</li>
        <li>Passwort in ausschließlich gehashter Form;</li>
        <li>Anmelde- und Sitzungsdaten, einschließlich Zeitpunkt der Registrierung und letzten Anmeldung;</li>
        <li>Bestätigungsstatus der E-Mail-Adresse;</li>
        <li>die in Abschnitt 6 beschriebenen Profil-, Einstellungs- und Nutzungsdaten;</li>
        <li>IP-Adresse, Geräte- und Browserinformationen sowie technische Protokolldaten.</li>
      </ul>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO; soweit technische Daten der Sicherheit,
        Fehleranalyse und Missbrauchsabwehr dienen, ergänzend Art. 6 Abs. 1 Buchst. f DSGVO. Supabase
        verarbeitet die Daten in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags gemäß
        Art. 28 DSGVO.
      </p>

      {/* ------------------------------------------------------------------ 6 */}
      <h2>6. Benutzerkonto und persönliche Funktionen</h2>

      <p><strong>6.1 Registrierung mit E-Mail-Adresse</strong></p>
      <p>
        Für die Registrierung benötigen wir Ihre E-Mail-Adresse, ein Passwort und einen Namen. Ohne diese
        Angaben kann kein Benutzerkonto angelegt werden; die Nutzung der öffentlich zugänglichen Inhalte
        bleibt davon unberührt.
      </p>
      <p>
        Nach der Registrierung senden wir Ihnen eine E-Mail zur Bestätigung Ihrer Adresse. Dies dient der
        Überprüfung, dass die E-Mail-Adresse Ihnen gehört, und der Verhinderung missbräuchlicher
        Registrierungen.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO, für Maßnahmen gegen Missbrauch ergänzend Art. 6
        Abs. 1 Buchst. f DSGVO. Die Kontodaten werden bis zur Löschung des Benutzerkontos gespeichert (siehe
        Abschnitt 15).
      </p>

      <p><strong>6.2 Anmeldung mit Google</strong></p>
      <p>
        Alternativ können Sie sich über „Mit Google anmelden“ registrieren und anmelden. Anbieter dieses
        Dienstes ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland („Google“).
      </p>
      <p>
        Wählen Sie diese Möglichkeit, werden Sie zu Google weitergeleitet. Google übermittelt uns nach
        erfolgreicher Anmeldung – abhängig von Ihrer Freigabe – Ihre Google-Benutzerkennung, Ihren Namen,
        Ihre E-Mail-Adresse und gegebenenfalls Ihr Profilbild. Ihr Google-Passwort erhalten wir nicht.
      </p>
      <p>
        Wir verwenden diese Daten ausschließlich, um Ihr Benutzerkonto anzulegen und Sie anzumelden.
        Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO. Für die Verarbeitung innerhalb Ihres
        Google-Kontos ist Google selbst verantwortlich; nähere Informationen enthält die
        Datenschutzerklärung von Google.
      </p>
      <p>
        Sie können die Verknüpfung jederzeit in den Einstellungen Ihres Google-Kontos aufheben. Ihr Konto bei
        Explore Scenic Routes bleibt davon unberührt und muss gegebenenfalls gesondert gelöscht werden.
      </p>

      <p><strong>6.3 Bestätigungs- und Sicherheits-E-Mails</strong></p>
      <p>
        Im Zusammenhang mit Ihrem Konto versenden wir ausschließlich E-Mails, die für dessen Nutzung
        erforderlich sind – etwa zur Bestätigung der E-Mail-Adresse, zum Zurücksetzen des Passworts, zur
        Änderung der E-Mail-Adresse oder bei sicherheitsrelevanten Ereignissen. Der Versand erfolgt über
        Supabase bzw. dessen Versanddienstleister. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO,
        ergänzend Art. 6 Abs. 1 Buchst. f DSGVO. Werbe- oder Newsletter-E-Mails versenden wir nicht.
      </p>

      <p><strong>6.4 Profilangaben und Avatar</strong></p>
      <p>
        In Ihrem Profil können Sie freiwillig weitere Angaben hinterlegen, insbesondere Anzeigename,
        Benutzername, Land, Stadt und einen kurzen Text über sich. Als Profilbild wählen Sie einen der von uns
        bereitgestellten Avatare oder verwenden Ihre Initialen; eigene Bilder können nicht hochgeladen
        werden.
      </p>
      <p>
        Soweit Sie in der Vergangenheit ein eigenes Profilbild hochgeladen oder bei der Anmeldung mit Google
        ein Profilbild übernommen haben, bleibt dieses gespeichert, bis Sie einen anderen Avatar wählen oder
        Ihr Konto löschen. Beim Wechsel zu einem vorgegebenen Avatar wird ein zuvor hochgeladenes Bild
        gelöscht.
      </p>
      <p>
        Ihre Profilangaben sind <span className="lp-fill">derzeit nicht öffentlich und nur für Sie selbst
        sichtbar</span>. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO. Sie können die Angaben jederzeit
        ändern oder löschen.
      </p>

      <p><strong>6.5 Einstellungen und Sitzungen</strong></p>
      <p>
        Wir speichern Ihre Einstellungen – etwa Sprache, Entfernungseinheit, Benachrichtigungs- und
        Datenschutzeinstellungen –, damit diese auf allen Ihren Geräten zur Verfügung stehen.
      </p>
      <p>
        In der Sitzungsübersicht zeigen wir Ihnen, auf welchen Geräten Sie angemeldet sind, und ermöglichen
        es Ihnen, andere Sitzungen zu beenden. Hierfür werden Sitzungskennungen, Zeitpunkte, Geräte- und
        Browserinformationen sowie gegebenenfalls die IP-Adresse verarbeitet.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO; die Sitzungsübersicht dient zudem dem Schutz Ihres
        Kontos (Art. 6 Abs. 1 Buchst. f DSGVO).
      </p>

      <p><strong>6.6 Gespeicherte Routen, „My Trips“ und Reiseplanung</strong></p>
      <p>
        Angemeldete Nutzer können Routen speichern, ihrem Bereich „My Trips“ hinzufügen und mit dem
        Reiseplaner eigene Reisen mit Zwischenstopps zusammenstellen. Dabei verarbeiten wir Ihre
        Benutzerkennung, die ausgewählten Routen und Stopps, deren Reihenfolge sowie die Zeitpunkte der
        Erstellung und Änderung.
      </p>
      <p>
        Diese Daten sind nicht öffentlich und werden anderen Nutzern nicht angezeigt. Rechtsgrundlage ist
        Art. 6 Abs. 1 Buchst. b DSGVO. Die Daten werden gespeichert, bis Sie sie entfernen oder Ihr Konto
        löschen.
      </p>

      <p><strong>6.7 Traveller Pass</strong></p>
      <p>
        Im Traveller Pass werden die von Ihnen abgeschlossenen Routen als „Stempel“ angezeigt. Hierzu
        verarbeiten wir die Zuordnung der abgeschlossenen Routen zu Ihrem Konto, das jeweilige Land und den
        Zeitpunkt des Abschlusses sowie Ihre Profilangaben. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. b DSGVO.
        Die Daten werden gelöscht, wenn Sie Ihr Konto löschen.
      </p>

      {/* ------------------------------------------------------------------ 7 */}
      <h2>7. Kontaktaufnahme und Feedback</h2>
      <p>
        Wenn Sie uns per E-Mail, über das Kontaktformular oder über die Support- und Feedbackfunktion
        kontaktieren, verarbeiten wir die von Ihnen übermittelten Angaben – insbesondere Ihre E-Mail-Adresse,
        gegebenenfalls Ihren Namen, das gewählte Thema, den Inhalt der Nachricht, die eingestellte Sprache sowie
        Datum und Uhrzeit.
      </p>
      {/* NEU: Kontaktformular */}
      <p>
        Nachrichten aus dem Kontaktformular werden in unserer Datenbank bei Supabase (siehe Abschnitt 5)
        gespeichert und sind nur für uns als Betreiber einsehbar. Sind Sie beim Absenden angemeldet, ordnen wir
        die Nachricht Ihrem Benutzerkonto zu. Zum Schutz vor automatisierten Spam-Nachrichten verwenden wir ein
        verstecktes Formularfeld, eine Mindestwartezeit sowie eine Begrenzung der Anzahl von Nachrichten pro
        E-Mail-Adresse und Stunde; dafür setzen wir weder Cookies noch Dienste Dritter ein.
      </p>
      <p>
        Betrifft Ihre Anfrage Ihr Benutzerkonto oder die Nutzung unserer Funktionen, ist Rechtsgrundlage
        Art. 6 Abs. 1 Buchst. b DSGVO; im Übrigen Art. 6 Abs. 1 Buchst. f DSGVO, gestützt auf unser
        berechtigtes Interesse an der Beantwortung von Anfragen und der Verbesserung unseres Angebots. Wir
        löschen die Daten, sobald Ihr Anliegen abschließend bearbeitet ist und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      {/* ------------------------------------------------------------------ 8 */}
      <h2>8. Google Maps</h2>
      <p>
        Für Karten, die Berechnung von Fahrtrouten im Reiseplaner und die Darstellung von Routen nutzen wir
        Google Maps. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.
      </p>
      <p>
        Google Maps wird erst geladen, nachdem Sie hierin eingewilligt haben. Bis dahin wird anstelle der
        Karte ein Platzhalter angezeigt, und es werden keine Daten an Google übermittelt.
      </p>
      <p>Nach Ihrer Einwilligung können insbesondere folgende Daten an Google übermittelt werden:</p>
      <ul>
        <li>IP-Adresse, Datum und Uhrzeit des Aufrufs;</li>
        <li>aufgerufene Seite und Referrer-URL;</li>
        <li>Browser-, Geräte- und Betriebssysteminformationen;</li>
        <li>die angezeigten Kartenausschnitte sowie Start-, Zwischen- und Zielpunkte geplanter Routen;</li>
        <li>Standortdaten, sofern Sie diese in Ihrem Browser freigegeben haben;</li>
        <li>Cookie- oder Gerätekennungen sowie – falls Sie dort angemeldet sind – Ihr Google-Konto.</li>
      </ul>
      <p>
        Google kann diese Daten auch zu eigenen Zwecken verarbeiten und mit Ihrem Google-Konto verknüpfen;
        hierauf haben wir keinen Einfluss. Eine Übermittlung in die USA ist möglich (siehe Abschnitt 13).
      </p>
      <p>
        Rechtsgrundlage ist Ihre Einwilligung nach § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 Buchst. a DSGVO. Die
        Einwilligung ist freiwillig; ohne sie bleibt die Website nutzbar, lediglich Karten und
        Routenberechnung stehen nicht zur Verfügung. Sie können Ihre Einwilligung jederzeit mit Wirkung für
        die Zukunft widerrufen – im Cookie-Hinweis oder, wenn Sie angemeldet sind, unter{" "}
        <em>Profil → Datenschutz</em>.
      </p>
      <p>
        Öffnen Sie eine Route über einen Link direkt in Google Maps, verlassen Sie unsere Website; für die
        anschließende Verarbeitung ist allein Google verantwortlich.
      </p>

      {/* ------------------------------------------------------------------ 9 */}
      <h2>9. Cookies und lokale Speicherung</h2>
      <p>
        Wir verwenden ausschließlich Cookies und vergleichbare Speichertechniken (insbesondere den Local
        Storage Ihres Browsers), die für den Betrieb der Website oder für von Ihnen ausdrücklich gewünschte
        Funktionen erforderlich sind:
      </p>
      <ul>
        <li>Anmeldestatus und Sitzungstoken zur sicheren Authentifizierung;</li>
        <li>Ihre Auswahl im Cookie-Hinweis;</li>
        <li>gewähltes Farbschema (hell oder dunkel) und gewählte Sprache;</li>
        <li>zwischengespeicherte Kartenberechnungen geplanter Routen, um diese schneller anzuzeigen.</li>
      </ul>
      <p>
        Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG, für eine damit verbundene Verarbeitung
        personenbezogener Daten Art. 6 Abs. 1 Buchst. b bzw. f DSGVO. Anmeldedaten verbleiben bis zur
        Abmeldung bzw. bis zum Ablauf des Tokens; die übrigen Einträge bleiben gespeichert, bis Sie sie in
        Ihrem Browser löschen.
      </p>
      <p>
        Ihre Entscheidung über die Einwilligung in Google Maps speichern wir außerdem – sofern Sie angemeldet
        sind – in Ihrem Konto, um Ihre Wahl geräteübergreifend zu berücksichtigen und die Einwilligung gemäß
        Art. 7 Abs. 1 DSGVO nachweisen zu können (Art. 6 Abs. 1 Buchst. c DSGVO).
      </p>

      {/* ------------------------------------------------------------------ 10 */}
      <h2>10. Bilder</h2>
      <p>
        Routen-, Landschafts- und Vorschaubilder werden über unseren eigenen Server bzw. unseren
        Speicheranbieter ausgeliefert. Beim Anzeigen der Bilder wird keine Verbindung zu den ursprünglichen
        Bildquellen (etwa Pexels) hergestellt.
      </p>

      {/* ------------------------------------------------------------------ 11 */}
      <h2>11. Empfänger</h2>
      <p>
        Wir geben personenbezogene Daten nur weiter, wenn hierfür eine Rechtsgrundlage besteht. Empfänger
        sind:
      </p>
      <ul>
        <li>Cloudflare, Inc. (Hosting und Auslieferung der Website);</li>
        <li>Supabase, Inc. (Datenbank, Anmeldung, Dateispeicher, System-E-Mails);</li>
        <li>die von Cloudflare und Supabase eingesetzten Unterauftragsverarbeiter;</li>
        <li>DomainFactory GmbH (Domain und DNS);</li>
        <li>Google Ireland Limited, sofern Sie Google Maps oder die Anmeldung mit Google nutzen;</li>
        <li>Behörden und Gerichte, soweit wir hierzu gesetzlich verpflichtet sind.</li>
      </ul>
      <p>
        Mit Dienstleistern, die Daten in unserem Auftrag verarbeiten, haben wir Verträge zur
        Auftragsverarbeitung nach Art. 28 DSGVO geschlossen.
      </p>

      {/* ------------------------------------------------------------------ 12 */}
      <h2>12. Pflicht zur Bereitstellung</h2>
      <p>
        Sie sind weder gesetzlich noch vertraglich verpflichtet, uns personenbezogene Daten bereitzustellen.
        Ohne die für die Registrierung erforderlichen Angaben (Abschnitt 6.1) können wir jedoch kein
        Benutzerkonto für Sie anlegen. Ohne die beim Seitenaufruf technisch anfallenden Daten (Abschnitt 4)
        kann die Website nicht angezeigt werden.
      </p>

      {/* ------------------------------------------------------------------ 13 */}
      <h2>13. Übermittlung in Drittländer</h2>
      <p>
        Einige der eingesetzten Anbieter haben ihren Sitz in den USA oder setzen dort Unterauftragsverarbeiter
        ein. Eine Übermittlung personenbezogener Daten in Länder außerhalb der Europäischen Union und des
        Europäischen Wirtschaftsraums erfolgt nur unter den Voraussetzungen der Art. 44 ff. DSGVO –
        insbesondere auf Grundlage des Angemessenheitsbeschlusses der Europäischen Kommission zum EU-US Data
        Privacy Framework, soweit der jeweilige Anbieter danach zertifiziert ist, oder auf Grundlage der
        Standardvertragsklauseln der Europäischen Kommission.
      </p>
      <p>
        Wir weisen darauf hin, dass in Drittländern ein geringeres Datenschutzniveau bestehen kann und
        Behörden dort unter Umständen auf Daten zugreifen können.
      </p>

      {/* ------------------------------------------------------------------ 14 */}
      <h2>14. Speicherdauer</h2>
      <p>
        Soweit in dieser Erklärung keine speziellere Speicherdauer genannt ist, speichern wir
        personenbezogene Daten nur so lange, wie es der jeweilige Zweck erfordert. Darüber hinaus speichern
        wir Daten nur, wenn gesetzliche Aufbewahrungspflichten bestehen, die Daten zur Geltendmachung,
        Ausübung oder Verteidigung von Rechtsansprüchen benötigt werden oder ein Sicherheitsvorfall
        aufzuklären ist. Anschließend werden die Daten gelöscht oder anonymisiert.
      </p>

      {/* ------------------------------------------------------------------ 15 */}
      <h2>15. Löschung des Benutzerkontos</h2>
      <p>
        Sie können Ihr Benutzerkonto jederzeit unter <em>Profil → Konto löschen</em> selbst löschen. Dabei
        werden Ihre Konto- und Profildaten, Ihr Avatar bzw. Profilbild, Ihre Einstellungen, gespeicherten
        Routen, Reisepläne, „My Trips“-Einträge und Traveller-Pass-Stempel gelöscht.
      </p>
      <p>
        Ausgenommen sind Daten, die wir aus gesetzlichen Gründen, zur Missbrauchsabwehr, zur Aufklärung von
        Sicherheitsvorfällen oder zur Verteidigung von Rechtsansprüchen vorübergehend aufbewahren müssen.
        In Datensicherungen können Daten für einen begrenzten Zeitraum verbleiben; sie werden dort nicht
        mehr verwendet und im Rahmen der regelmäßigen Löschzyklen entfernt.
      </p>

      {/* ------------------------------------------------------------------ 16 */}
      <h2>16. Datensicherheit</h2>
      <p>
        Wir treffen angemessene technische und organisatorische Maßnahmen, um Ihre Daten vor Verlust,
        Manipulation und unbefugtem Zugriff zu schützen – insbesondere eine durchgehend verschlüsselte
        Übertragung (TLS/HTTPS), die Speicherung von Passwörtern ausschließlich in gehashter Form,
        Zugriffsbeschränkungen auf Datenbankebene, die Trennung öffentlicher und privater Daten sowie die
        regelmäßige Aktualisierung der eingesetzten Systeme. Eine absolute Sicherheit kann bei der
        elektronischen Datenverarbeitung gleichwohl nicht gewährleistet werden.
      </p>

      {/* ------------------------------------------------------------------ 17 */}
      <h2>17. Minderjährige</h2>
      <p>
        Die öffentlichen Inhalte der Website können ohne Registrierung genutzt werden. Ein Benutzerkonto
        dürfen nur Personen anlegen, die mindestens 16 Jahre alt sind. Erfahren wir, dass Daten einer
        jüngeren Person ohne die erforderliche Zustimmung der Erziehungsberechtigten verarbeitet wurden,
        löschen wir diese, soweit keine andere Rechtsgrundlage besteht.
      </p>

      {/* ------------------------------------------------------------------ 18 */}
      <h2>18. Ihre Rechte</h2>
      <p>Ihnen stehen nach Maßgabe der gesetzlichen Bestimmungen folgende Rechte zu:</p>
      <ul>
        <li>Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO);</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO);</li>
        <li>Löschung Ihrer Daten (Art. 17 DSGVO);</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO);</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO);</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO, siehe Abschnitt 19);</li>
        <li>Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO, siehe Abschnitt 20);</li>
        <li>Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO, siehe Abschnitt 21).</li>
      </ul>
      <p>
        Zur Ausübung Ihrer Rechte genügt eine Nachricht an die in Abschnitt 1 genannte E-Mail-Adresse. Bei
        begründeten Zweifeln an Ihrer Identität können wir zusätzliche Informationen anfordern, um eine
        Herausgabe oder Löschung von Daten an bzw. durch Unbefugte zu verhindern.
      </p>

      {/* ------------------------------------------------------------------ 19 */}
      <h2>19. Widerspruchsrecht nach Art. 21 DSGVO</h2>
      <p>
        <strong>
          Soweit wir Ihre Daten auf Grundlage von Art. 6 Abs. 1 Buchst. f DSGVO verarbeiten, haben Sie das
          Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit Widerspruch gegen
          diese Verarbeitung einzulegen.
        </strong>{" "}
        Wir verarbeiten die betroffenen Daten danach nicht mehr, es sei denn, wir können zwingende
        schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die
        Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
      </p>

      {/* ------------------------------------------------------------------ 20 */}
      <h2>20. Widerruf von Einwilligungen</h2>
      <p>
        Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Die
        Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt. Ihre Einwilligung in
        Google Maps können Sie im Cookie-Hinweis oder unter <em>Profil → Datenschutz</em> ändern.
      </p>

      {/* ------------------------------------------------------------------ 21 */}
      <h2>21. Beschwerderecht bei einer Aufsichtsbehörde</h2>
      <p>
        Sie können sich bei jeder Datenschutzaufsichtsbehörde beschweren, insbesondere in dem Mitgliedstaat
        Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes. Für
        uns zuständig ist:
      </p>
      <p>
        Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)<br />
        Promenade 18<br />
        91522 Ansbach<br />
        Deutschland<br />
        Telefon: +49 981 180093-0<br />
        Website: www.lda.bayern.de
      </p>

      {/* ------------------------------------------------------------------ 22 */}
      <h2>22. Automatisierte Entscheidungen</h2>
      <p>
        Eine ausschließlich automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22
        DSGVO findet nicht statt.
      </p>

      {/* ------------------------------------------------------------------ 23 */}
      <h2>23. Änderungen dieser Datenschutzerklärung</h2>
      <p>
        Wir passen diese Datenschutzerklärung an, sobald Änderungen der Website, der eingesetzten Dienste
        oder der Rechtslage dies erfordern. Es gilt jeweils die auf dieser Seite veröffentlichte Fassung.
      </p>
    </LegalLayout>
  );
}