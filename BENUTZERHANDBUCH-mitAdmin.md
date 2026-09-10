# Pausenaufsicht Planer – Kurzanleitung

Diese Anleitung richtet sich an **Lehrkräfte** (Teil 1) und **Administrator:innen**
(Teil 2). Technische Installation und Konfiguration stehen in der `README.md`.

---

## 1. Für Lehrkräfte

### 1.1 Anmelden

Die Seite im Browser öffnen und mit dem **Schul-Login** anmelden
(AD-Kennung + Passwort, dieselben Daten wie am Schulrechner).

- Ein eigenes Konto muss nicht angelegt werden — beim ersten Login wird die
  Lehrkraft automatisch aus dem Verzeichnis übernommen.
- Ihr Kürzel steht danach oben rechts im Kopfbereich. Alle Eintragungen laufen
  automatisch auf dieses Kürzel.
- **Abmelden** über den Button oben rechts.

### 1.2 Der Plan: eine Wochenvorlage

Der Plan ist eine **Wochenvorlage**: Was für Montag eingetragen ist, gilt für
**jeden** Montag der laufenden Planungsperiode (z. B. Halbjahr). Es gibt keine
Eintragung für einzelne Kalenderwochen.

Aufbau der Ansicht:

| Element | Bedeutung |
|---|---|
| Reiter **Rendsburg** / **Eckernförde** | Standort umschalten |
| Block pro Aufsichtsbereich | z. B. „RD 3/4 (2 Aufsichten)" |
| Zeilen | Pausenzeiten (vor d. 1. Std., 2. → 3., …) |
| Spalten | Montag bis Freitag |

Farben der Felder:

| Farbe | Bedeutung |
|---|---|
| Grau, gestrichelt, „Leer" | Aufsicht ist **unbesetzt** |
| Grün, mit Kürzel | Aufsicht ist **vergeben** |
| Gelb, mit 🔁 | Aufsicht wird **zum Tausch angeboten** |

**Am Smartphone** wird pro Bereich nur ein Wochentag angezeigt; mit den Pfeilen
**‹ ›** über der Tabelle wird zwischen den Tagen geblättert.

Alle Änderungen erscheinen **sofort bei allen** geöffneten Browsern — ein
Neuladen der Seite ist nicht nötig.

### 1.3 Aufsicht übernehmen

1. Auf ein graues Feld („Leer") klicken.
2. Im Dialog stehen Bereich, Zeit, Tag und die Nummer der Aufsicht; Ihr Kürzel
   ist bereits voreingetragen (fremde Kürzel können Sie nicht eintragen).
3. **Zuweisen** klicken.

Sind Sie am selben Tag zur selben Pause bereits woanders eingeteilt, erscheint
eine Warnung mit dem betreffenden Bereich. Sie können dann abbrechen oder
bewusst fortfahren.

### 1.4 Eigene Aufsicht abgeben oder ändern

Klick auf Ihre eigene (grüne) Aufsicht öffnet den Dialog mit drei Optionen:

- **Entfernen** – die Aufsicht wird frei und ist wieder grau.
- **Zum Tausch anbieten** – die Aufsicht bleibt bei Ihnen, wird aber gelb
  markiert und erscheint in der Tauschbörse (siehe 1.5).
- **Angebot zurückziehen** – bei bereits angebotenen Aufsichten.

Fremde Aufsichten lassen sich nicht bearbeiten; der Versuch wird mit
„Sie können nur Ihre eigenen Aufsichten bearbeiten" abgewiesen.

### 1.5 Tauschbörse

Über den Button **🔁 Tauschbörse** im Kopfbereich (oder per Klick auf ein gelbes
Feld im Plan):

- Die Liste zeigt alle angebotenen Aufsichten mit Tag, Zeit, Bereich, Standort
  und anbietender Person.
- **Übernehmen** → nach Bestätigung wechselt die Aufsicht sofort auf Ihr Kürzel.
  Falls Sie zu dieser Zeit schon eine Aufsicht haben, warnt der Dialog vorher.
- Eigene Angebote lassen sich hier mit **Zurückziehen** beenden.

Wird eine Aufsicht gleichzeitig von zwei Personen übernommen, bekommt die zweite
Person die Meldung „Diese Aufsicht wurde gerade von jemand anderem übernommen".

> **Wichtig:** Nach der Übertragung des Plans nach UNTIS werden Tausche dort
> nicht automatisch nachgeführt — Änderungen bitte auch in UNTIS nachziehen.

### 1.6 Meine Aufsichten

Der Button **Meine Aufsichten** zeigt Ihre persönliche Übersicht, sortiert nach
Wochentag und Pause, mit Bereich und Nummer der Aufsicht; angebotene Aufsichten
sind mit 🔁 gekennzeichnet. Über **Drucken** lässt sich die Liste ausdrucken oder
als PDF speichern.

### 1.7 Wenn die Eintragung beendet ist

Sobald die Administration die Eintragung stoppt, erscheint ein Hinweisschild
über dem abgedunkelten Plan — standardmäßig **„Ab jetzt bitte Pausenaufsichten
bei WebUntis beachten"**. Ab diesem Moment sind Eintragen, Ändern und Tauschen
gesperrt; das Schild lässt sich nicht wegklicken, es bleibt nur **Abmelden**.
Der aktuelle Stand steht dann in WebUntis.

### 1.8 Plan drucken / als PDF speichern

**🖨️ Drucken/PDF** erzeugt eine druckoptimierte Fassung der Wochenvorlage für den
gerade gewählten Standort (alle Bereiche, Mo–Fr, unbesetzte Felder als „—").
Im Druckdialog des Browsers wahlweise drucken oder als PDF sichern.

---

## 2. Für Administrator:innen

Das Admin-Panel liegt unter `/admin` und ist nur für Kennungen freigeschaltet,
die serverseitig als Admin hinterlegt sind. Die Anmeldung erfolgt ebenfalls mit
dem Schul-Login.

Im Admin-Panel gilt zusätzlich:

- **Jede** Aufsicht kann zugewiesen, geändert, entfernt, angeboten oder
  zurückgezogen werden — nicht nur eigene.
- Beim Zuweisen ist das Suchfeld frei: Lehrkraft über Kürzel oder Namen suchen
  (ab 2 Zeichen) und auswählen.
- Der Standort wird über das Auswahlfeld **Standort** umgeschaltet.

### 2.1 Zeitslot-Verfügbarkeit konfigurieren

Unter **Zeitslot-Verfügbarkeit konfigurieren → Konfiguration anzeigen** legt eine
Matrix fest, welche Pausenzeiten für welchen Bereich überhaupt angeboten werden.
Ein Häkchen entfernen blendet die Kombination in der gesamten Planung aus
(grün = verfügbar, rot = ausgeblendet). Die Änderung greift sofort.

### 2.2 Aufsichten pro Lehrkraft

Unter **Aufsichten pro Lehrkraft (Wochenvorlage) → Übersicht anzeigen** steht,
wie viele Aufsichten jede Lehrkraft in der aktuellen Vorlage übernommen hat.
Lehrkräfte **ohne** Aufsicht sind rot hervorgehoben, darüber steht die Summe
(„… Lehrkräfte insgesamt, davon … ohne Aufsicht"). Diese Ansicht ist nur für
Admins sichtbar.

### 2.3 Neue Planungsperiode starten

**Neue Planungsperiode starten** (z. B. zum Halbjahreswechsel) legt eine neue
Periode an:

- Die Wochenvorlage ist danach **leer** und wird neu geplant.
- Die Zuweisungen der bisherigen Periode bleiben in der Datenbank **archiviert**
  und werden nicht gelöscht.
- Der Schritt betrifft **beide Standorte** gleichzeitig und lässt sich in der
  Oberfläche nicht rückgängig machen — daher vorher ggf. den Plan über
  **🖨️ Drucken/PDF** sichern.

### 2.4 Eintragung stoppen

**Eintragung stoppen** beendet die Eintragungsphase für das Kollegium:

- Vor dem Stoppen lässt sich der **Hinweistext** anpassen; vorbelegt ist
  „Ab jetzt bitte Pausenaufsichten bei WebUntis beachten".
- Alle angemeldeten Lehrkräfte bekommen den Hinweis **sofort** als
  Schild über dem abgedunkelten Plan — ohne Neuladen. Eintragen, Ändern,
  Löschen und die Tauschbörse sind für sie gesperrt.
- **Sie selbst können als Admin weiterhin ändern** und nachtragen; im
  Admin-Panel erinnert ein gelber Streifen an die aktive Sperre.
- **Eintragung freigeben** (gleicher Button) hebt die Sperre wieder auf.
- Die Sperre hängt an der Planungsperiode: Eine **neue Planungsperiode**
  startet automatisch wieder offen.

### 2.5 Drucken

**🖨️ Drucken/PDF** funktioniert wie in der Hauptansicht und exportiert die
Wochenvorlage des gewählten Standorts.

---

## 3. Häufige Meldungen

| Meldung | Ursache / Abhilfe |
|---|---|
| „Sie können nur Ihre eigenen Aufsichten bearbeiten" | Es wurde eine fremde Aufsicht angeklickt. Für einen Tausch die Kollegin/den Kollegen bitten, die Aufsicht anzubieten. |
| „Diese Aufsicht ist bereits vergeben" | Jemand war eine Sekunde schneller. Seite prüfen und ein anderes freies Feld wählen. |
| „Diese Aufsicht wird nicht (mehr) zum Tausch angeboten" | Das Angebot wurde inzwischen zurückgezogen oder übernommen. |
| „Ab jetzt bitte Pausenaufsichten bei WebUntis beachten" | Die Administration hat die Eintragung gestoppt. Der aktuelle Stand steht in WebUntis. |
| „Anmeldung erforderlich – bitte neu anmelden" | Die Sitzung ist abgelaufen. Seite neu laden und erneut anmelden. |
| „Verbindungsfehler" | Netzwerk- oder Serverproblem. Seite neu laden; hält es an, bitte an die Administration wenden. |

Bei Anmeldeproblemen (falsches Passwort, gesperrtes Konto) hilft nur die
Schul-IT — die Anwendung speichert keine Passwörter.
