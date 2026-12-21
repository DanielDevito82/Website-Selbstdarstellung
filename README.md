# Meine Forscher-Website – so funktioniert sie

Alle Inhalte pflegst du in der **Admin-Konsole [Pages CMS](https://app.pagescms.org)**, einem Formular im Browser. Code musst du dafür nicht anfassen. Die kostenlose Version reicht.

In der Konsole gibt es drei Bereiche:

| Bereich | Was du dort einstellst |
|---|---|
| **1 · Allgemein & Ein/Aus-Schalter** | Name, Foto, E-Mail, Adresse, Profile (ORCID, Google Scholar, ResearchGate, Institut …), Publikationen, Vorträge, Suchmaschinen-Angaben. Hier schaltest du jeden Bereich der Website ein oder aus und die deutsche Version an oder ab. |
| **2 · Texts English (Standard)** | Position, Über mich, Aktuelles, Forschungsprojekte, Impressum, Datenschutzerklärung, Kurzbeschreibung für Google. |
| **3 · Texte Deutsch** | Dasselbe auf Deutsch. |

Die längeren Texte (Über mich, Aktuelles, Projektbeschreibungen, Impressum, Datenschutz) haben einen **Texteditor** wie in Word: fett, kursiv, unterstrichen, Überschriften (für größere Schrift), Listen, Zitate und Links. Links, auch einfach eingetippte Adressen wie `https://…` oder `www.…`, sind auf der Website klickbar. Links zu anderen Websites öffnen sich in einem neuen Tab.

Jeder einzelne Eintrag (Publikation, Vortrag, Meldung, Projekt) hat zusätzlich einen Schalter **Anzeigen**, mit dem du ihn ausblenden kannst, ohne ihn zu löschen.

**Eigene Bereiche:** In *2 · Texts English* und *3 · Texte Deutsch* gibt es unter *Eigene Bereiche* „Hinzufügen“. Du gibst eine Überschrift ein, wählst die Stelle auf der Seite und schreibst den Inhalt mit dem Editor. Der Bereich sieht aus wie die anderen und bekommt automatisch einen Link im Menü oben. Ein ausgeschaltetes Beispiel („Teaching“ / „Lehre“) ist schon angelegt.

**Beispiel Profile:** Der Bereich „Profile“ ist jetzt ausgeschaltet. Sobald du Links hast, trägst du sie unter *Wissenschaftliche Profile* ein und setzt bei *Bereiche ein- und ausschalten* den Haken bei *Profile*. Leere Felder werden nie angezeigt.

## Einmalig einrichten (ca. 15 Minuten)

1. **GitHub-Konto anlegen** auf [github.com](https://github.com) (kostenlos).
2. **Neues Repository anlegen**, z. B. `website`, und den Inhalt der ZIP-Datei hochladen („Add file“ → „Upload files“). Wichtig: Die Ordner `.github` und die Datei `.pages.yml` müssen mit hoch. Am einfachsten ziehst du den ganzen entpackten Ordnerinhalt ins Upload-Fenster.
3. **Veröffentlichen einschalten:** Im Repository *Settings → Pages*, bei „Source“ **GitHub Actions** wählen. Danach wird die Website bei jeder Änderung automatisch neu veröffentlicht, nach etwa einer Minute ist sie unter `https://DEIN-NAME.github.io/website/` erreichbar.
4. **Admin-Konsole verbinden:** Auf [app.pagescms.org](https://app.pagescms.org) mit GitHub anmelden, Pages CMS für dein Repository erlauben und das Repository öffnen.
5. **Website-Adresse eintragen:** In der Konsole unter *Suchmaschinen & geteilte Links* die Adresse deiner Website eintragen. Damit funktionieren Vorschaubilder beim Teilen, die Sitemap für Google und die Verknüpfung deiner Profile.

## Im Alltag

- **Neue Publikation:** *1 · Allgemein* → *Publikationen* → „Hinzufügen“ → ausfüllen → nach oben ziehen → **Speichern**.
- **Neue Meldung unter Aktuelles:** *2 · Texts English* → *Aktuelles* → „Hinzufügen“. Zuerst in *2 · Texts English*, und falls die deutsche Version aktiv ist, auch in *3 · Texte Deutsch*.
- **Neues Foto:** *1 · Allgemein* → *Porträtfoto* → hochladen → speichern.

Jede Änderung wird von GitHub protokolliert und lässt sich zurücknehmen.

## Was automatisch passiert

- **Spamschutz:** Die E-Mail-Adresse steht nicht im Quelltext der Seite und erscheint erst, wenn jemand auf „E-Mail-Adresse anzeigen“ klickt.
- **Sprache:** Die Website erscheint standardmäßig auf Englisch. Ist die deutsche Version eingeschaltet, kann man oben rechts umschalten, und die Wahl wird gemerkt. Impressum und Datenschutz bleiben immer auch auf Deutsch abrufbar, weil die deutsche Fassung rechtlich maßgeblich ist.
- **Suchmaschinen:** Beim Veröffentlichen werden Seitentitel, Beschreibung, Vorschaubild für geteilte Links (LinkedIn, Mastodon, WhatsApp …), strukturierte Personendaten für Google, `sitemap.xml` und `robots.txt` erzeugt.

## Eigene Domain

Domain (z. B. `vorname-nachname.de`) bei einem Anbieter kaufen, dann in GitHub unter *Settings → Pages → Custom domain* eintragen und den DNS-Anweisungen von GitHub folgen. Danach die neue Adresse auch in der Konsole unter *Suchmaschinen & geteilte Links* eintragen.

## Impressum und Datenschutz

Die Texte sind **Vorlagen für Deutschland**, keine Rechtsberatung. Bitte ersetze die Platzhalter durch deine Angaben (ladungsfähige Anschrift, keine Postfachadresse) und lass sie im Zweifel kurz prüfen, etwa von der Rechtsabteilung oder Pressestelle deiner Hochschule. Für eine Website in Österreich gelten andere Angaben (§ 5 ECG, § 25 MedienG).
