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
