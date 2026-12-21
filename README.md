# Meine Forscher-Website – so funktioniert sie

Alle Inhalte pflegst du in der **Admin-Konsole [Pages CMS](https://app.pagescms.org)**, einem Formular im Browser. Code musst du dafür nicht anfassen. Die kostenlose Version reicht.

In der Konsole gibt es zwei Bereiche:

| Bereich | Was du dort einstellst |
|---|---|
| **1 · Allgemein & Ein/Aus-Schalter** | Name, Foto, E-Mail, Adresse, Profile (ORCID, Google Scholar, ResearchGate, Institut …), Publikationen, Vorträge, **Design** (Farben, Schriften, Größen, eigenes CSS), Suchmaschinen-Angaben. Hier schaltest du auch jeden Bereich der Website ein oder aus. |
| **2 · Texte (Englisch)** | Position, Über mich, Aktuelles, Forschungsprojekte, Impressum, Datenschutzerklärung, Kurzbeschreibung für Google. |

Die längeren Texte (Über mich, Aktuelles, Projektbeschreibungen, Impressum, Datenschutz) haben einen **Texteditor** wie in Word: fett, kursiv, unterstrichen, Überschriften (für größere Schrift), Listen, Zitate und Links. Links, auch einfach eingetippte Adressen wie `https://…` oder `www.…`, sind auf der Website klickbar. Links zu anderen Websites öffnen sich in einem neuen Tab.

Jeder einzelne Eintrag (Publikation, Vortrag, Meldung, Projekt) hat zusätzlich einen Schalter **Anzeigen**, mit dem du ihn ausblenden kannst, ohne ihn zu löschen.

**Eigene Bereiche:** In *2 · Texte (Englisch)* gibt es unter *Eigene Bereiche* „Hinzufügen“. Du gibst eine Überschrift ein, wählst die Stelle auf der Seite und schreibst den Inhalt mit dem Editor. Der Bereich sieht aus wie die anderen und bekommt automatisch einen Link im Menü oben. Ein ausgeschaltetes Beispiel („Teaching“) ist schon angelegt.

**Beispiel Profile:** Der Bereich „Profile“ ist jetzt ausgeschaltet. Sobald du Links hast, trägst du sie unter *Wissenschaftliche Profile* ein und setzt bei *Bereiche ein- und ausschalten* den Haken bei *Profile*. Leere Felder werden nie angezeigt.

## Hosting bei Cloudflare (einmalig einrichten, ca. 10 Minuten)

Die Website liegt auf GitHub und wird bei jeder Änderung automatisch bei Cloudflare veröffentlicht. Dafür braucht GitHub einmalig zwei Zugangsdaten von Cloudflare:

1. **API-Token erstellen:** Im Cloudflare-Dashboard oben rechts auf dein Profil → *My Profile* → *API Tokens* → *Create Token* → Vorlage **„Edit Cloudflare Workers“** → *Use template* → *Continue to summary* → *Create Token*. Den angezeigten Token kopieren (er wird nur einmal angezeigt).
2. **Account-ID kopieren:** Im Dashboard auf *Workers & Pages*. Rechts steht die **Account ID**.
3. **Beides in GitHub hinterlegen:** Im Repository *Settings → Secrets and variables → Actions → New repository secret*:
   - Name `CLOUDFLARE_API_TOKEN`, Wert: der Token
   - Name `CLOUDFLARE_ACCOUNT_ID`, Wert: die Account-ID
4. **Erste Veröffentlichung:** Reiter *Actions* → „Bei Cloudflare veröffentlichen“ → *Run workflow*. Danach ist die Seite unter `https://website-selbstdarstellung.<dein-name>.workers.dev` erreichbar (die genaue Adresse steht im Cloudflare-Dashboard unter *Workers & Pages*).
5. **Eigene Domain:** In Cloudflare unter *Workers & Pages* → `website-selbstdarstellung` → *Settings* → *Domains & Routes* → *Add* → *Custom domain*. Liegt die Domain schon bei Cloudflare, geht das mit einem Klick.
6. **Adresse in der Konsole eintragen:** Unter *Suchmaschinen & geteilte Links* die endgültige Adresse eintragen (Vorschaubilder, Sitemap).

**Admin-Konsole:** Auf [app.pagescms.org](https://app.pagescms.org) mit GitHub anmelden und das Repository öffnen. Jede gespeicherte Änderung landet automatisch bei Cloudflare.

## Im Alltag

- **Neue Publikation:** *1 · Allgemein* → *Publikationen* → „Hinzufügen“ → ausfüllen → nach oben ziehen → **Speichern**.
- **Neue Meldung unter Aktuelles:** *2 · Texte (Englisch)* → *Aktuelles* → „Hinzufügen“.
- **Neues Foto:** *1 · Allgemein* → *Porträtfoto* → hochladen → speichern.

Jede Änderung wird von GitHub protokolliert und lässt sich zurücknehmen.

## Design anpassen

Unter *1 · Allgemein* → *Design* stellst du ein:

- **Farbschema** aus einer Liste wählen (z. B. „Klassisch“, „Sand“, „Salbei“, „Nachtblau“). Jedes Schema bringt passende Farben für den hellen und dunklen Modus mit.
- **Linkfarbe** aus einer Liste wählen (Blau, Petrol, Bordeaux, Orange …) oder leer lassen, dann passt sie zum Schema.
- **Eigene Farben** (optional, für Fortgeschrittene): einzelne Farben als Hex-Code wie `#1f4e8c` überschreiben. Leere Felder nehmen die Farbe aus dem Schema.
- **Dunkler Modus** an oder aus.
- **Schriften** für den Fließtext und für Menü und Überschriften. Es sind nur Schriften auswählbar, die auf den Geräten schon vorhanden sind. So lädt die Seite nichts von fremden Servern und die Datenschutzerklärung bleibt korrekt.
- **Schriftgröße, Textbreite, Form und Größe des Fotos**, Bereichsüberschriften in Großbuchstaben ja oder nein.
- **Eigenes CSS** für alles Weitere. Es wird zuletzt angewendet und überschreibt damit alles andere. Beispiel: `header h1 { color: #c2410c; }` färbt deinen Namen orange.

Leere Felder bedeuten: Standardwert.

## Was automatisch passiert

- **Spamschutz:** Die E-Mail-Adresse steht nicht im Quelltext der Seite und erscheint erst, wenn jemand auf „E-Mail-Adresse anzeigen“ klickt.
- **Sprache:** Die Website ist ausschließlich auf Englisch.
- **Suchmaschinen:** Beim Veröffentlichen werden Seitentitel, Beschreibung, Vorschaubild für geteilte Links (LinkedIn, Mastodon, WhatsApp …), strukturierte Personendaten für Google, `sitemap.xml` und `robots.txt` erzeugt.

## Impressum und Datenschutz

Die Texte sind **Vorlagen für Deutschland**, keine Rechtsberatung. Bitte ersetze die Platzhalter durch deine Angaben (ladungsfähige Anschrift, keine Postfachadresse) und lass sie im Zweifel kurz prüfen, etwa von der Rechtsabteilung oder Pressestelle deiner Hochschule. Für eine Website in Österreich gelten andere Angaben (§ 5 ECG, § 25 MedienG).
