# Pausenaufsicht Planer

Ein interaktives Webbasiertes System zur Planung von Pausenaufsichten in Schulen.

> **Anleitung für Lehrkräfte und Admins:** [BENUTZERHANDBUCH.md](BENUTZERHANDBUCH.md)
> — diese Datei hier beschreibt Installation, Konfiguration und Betrieb.

## Features

- **Benutzerfreundliche Oberfläche**: Intuitive Klick-basierte Zuweisung von Aufsichten
- **Echtzeit-Updates**: WebSocket-basierte Live-Aktualisierungen für simultane Bearbeitung
- **Verschlüsselte Daten**: Lehrerdaten werden verschlüsselt in der Datenbank gespeichert
- **Admin-Panel**: Zeitslot-Verfügbarkeit, Auswertung pro Lehrkraft, Planungsperioden
- **Eintragung stoppen**: Admin beendet die Eintragungsphase — alle Lehrkräfte
  sehen sofort ein Hinweisschild (z. B. „Ab jetzt bitte Pausenaufsichten bei
  WebUntis beachten")
- **Druck/PDF-Export**: Wochenvorlage und persönliche Aufsichten drucken
- **Responsive Design**: Funktioniert auf Desktop und mobilen Geräten
- **Validierung**: Warnung bei Doppelbelegung und Überschreibung bestehender Zuweisungen
- **Visuelle Rückmeldung**: Graue Zellen für leere Slots, grüne für belegte, gelbe für Tauschangebote

## Technische Details

- **Backend**: Node.js mit Express.js
- **Datenbank**: SQLite mit verschlüsselten Lehrerdaten
- **Frontend**: Vanilla JavaScript mit WebSocket-Unterstützung
- **Authentifizierung**: Session-basiert mit Passwort-Schutz

## Installation

1. **Abhängigkeiten installieren**:

   ```bash
   npm install
   ```

2. **Konfiguration anlegen**:

   ```bash
   cp .env.example .env
   # Werte ausfüllen (LDAP-Zugang, SESSION_SECRET, ENCRYPTION_KEY, ADMIN_USERS)
   ```

3. **Server starten**:

   ```bash
   npm start
   ```

4. **Zugriff**:
   - Hauptanwendung: `http://localhost:3000`
   - Admin-Panel: `http://localhost:3000/admin`

## Konfiguration

### Anmeldung (LDAP / Active Directory)

Die Anmeldung erfolgt mit dem persönlichen Schul-Login (AD-Kennung + Passwort)
gegen das Active Directory. Sobald `LDAP_URL` in der `.env` gesetzt ist, ist
der LDAP-Modus aktiv:

- Lehrkräfte werden **beim ersten Login automatisch angelegt** (Kürzel =
  AD-Kennung, Anzeigename aus dem AD). Eine `teacher.csv` wird nicht mehr
  benötigt.
- Jede Lehrkraft ist durch die Anmeldung eindeutig identifiziert — die
  frühere Kürzel-Auswahl entfällt.
- **Admin-Rechte** erhalten die in `ADMIN_USERS` (Komma-getrennt)
  eingetragenen Kennungen.
- Empfohlen ist der **Direkt-Bind** (`LDAP_BIND_USER_TEMPLATE`, z. B.
  `SNRD\{{username}}`) — dann ist kein Service-Account nötig. Alternativ
  Service-Account über `LDAP_BIND_DN`/`LDAP_BIND_PW`.

Alle Variablen sind in `.env.example` dokumentiert. Zum Testen der
LDAP-Verbindung (direkt auf dem Server, ohne Webserver):

```bash
npm run ldap-test -- <benutzername> <passwort>
```

### Legacy-Modus (ohne LDAP)

Ist `LDAP_URL` nicht gesetzt, läuft der bisherige Modus mit gemeinsamem
Passwort (`USER_PASSWORD` / `ADMIN_PASSWORD` in der `.env`) und
anschließender Kürzel-Auswahl — gedacht für lokale Entwicklung und Tests.

### Aufsichtsbereiche

Die folgenden Bereiche sind vorkonfiguriert:

**Rendsburg:**
- **RD A**: 2 Aufsichten
- **RD 0/1/2**: 2 Aufsichten
- **RD 3/4**: 2 Aufsichten
- **RD 5/6/7**: 1 Aufsicht
- **SOZ A**: 1 Aufsicht
- **SOZ G**: 1 Aufsicht

**Eckernförde:**
- **ABS I**: 1 Aufsicht
- **ECK I**: 1 Aufsicht
- **ECK II**: 1 Aufsicht
- **ECK III**: 1 Aufsicht
- **SOZ E**: 1 Aufsicht

### Pausenzeiten

- vor d. 1. Std.
- 2. -> 3.
- 4. -> 5.
- 6. -> 7.
- 8. -> 9.

## Deployment auf Plesk-Server

1. **Dateien hochladen**:

   - Alle Projektdateien in das Webverzeichnis kopieren
   - `.env` mit LDAP-Zugangsdaten anlegen (siehe `.env.example`)

2. **Node.js konfigurieren**:

   - Node.js-Anwendung in Plesk erstellen
   - Startdatei: `server.js`
   - Port: 3000 (oder von Plesk zugewiesener Port)

3. **Abhängigkeiten installieren**:

   ```bash
   npm install --production
   ```

4. **Umgebungsvariablen** (optional):

   - `PORT`: Server-Port (Standard: 3000)
   - `NODE_ENV`: production

5. **Anwendung starten**:
   - Über Plesk-Interface oder
   - `npm start`

## Verwendung

Die ausführliche Bedienanleitung steht im
[Benutzerhandbuch](BENUTZERHANDBUCH.md). Kurzfassung:

### Für Lehrkräfte

1. **Anmelden**: Mit Schul-Login (Benutzername + Passwort) anmelden
2. **Standort wählen**: Reiter Rendsburg / Eckernförde
3. **Aufsicht übernehmen**: Auf ein leeres (graues) Feld klicken und bestätigen
4. **Änderungen**: Klick auf die eigene (grüne) Aufsicht zum Entfernen oder
   Anbieten in der Tauschbörse

### Für Administratoren

1. **Admin-Anmeldung**: Unter `/admin` mit Schul-Login anmelden (Kennung muss in
   `ADMIN_USERS` stehen)
2. **Zeitslot-Verfügbarkeit**: Festlegen, welche Pausenzeiten je Bereich gelten
3. **Lehrkräfte-Übersicht**: Anzahl Aufsichten pro Lehrkraft in der Wochenvorlage
4. **Planungsperioden**: Neue Periode starten (Vorlage leeren, Altdaten bleiben
   archiviert)
5. **Eintragung stoppen**: Eintragungsphase beenden und Hinweisschild anzeigen
6. **Druck/PDF**: Wochenvorlage des gewählten Standorts exportieren

## Sicherheit

- **Authentifizierung**: LDAP-Bind gegen das Active Directory (persönliche Zugangsdaten, keine Passwort-Speicherung in der Anwendung)
- **Verschlüsselung**: Lehrerdaten werden mit AES-256 verschlüsselt (Schlüssel über `ENCRYPTION_KEY` in der `.env`)
- **Session-Management**: Session-basierte Authentifizierung (`SESSION_SECRET` in der `.env`)
- **Konfiguration**: Keine Zugangsdaten im Repository — alles über `.env` (nicht eingecheckt)

## Tauschbörse

Kolleg:innen können eigene Aufsichten **zum Tausch anbieten** (Klick auf die
eigene Aufsicht → „Zum Tausch anbieten"). Angebotene Aufsichten sind im Plan
gelb markiert (🔁) und erscheinen in der **Tauschbörse** (Button im
Kopfbereich). Wer übernehmen möchte, klickt das Angebot an und bestätigt —
die Aufsicht wechselt sofort, alle offenen Browser aktualisieren sich live.
Angebote lassen sich jederzeit zurückziehen; Admins können jede Aufsicht
anbieten bzw. Angebote zurückziehen.

Hinweis: Nach der Übertragung nach UNTIS sind Tausche im Tool nicht mehr
automatisch dort abgebildet — Änderungen dann auch in UNTIS nachziehen.

## Eintragung stoppen

Mit **Eintragung stoppen** im Admin-Panel wird die Eintragungsphase beendet.
Der Admin kann dabei den Hinweistext anpassen; vorbelegt ist „Ab jetzt bitte
Pausenaufsichten bei WebUntis beachten".

- Lehrkräfte sehen den Hinweis sofort (per WebSocket, ohne Neuladen) als
  nicht schließbares Schild über dem abgedunkelten Plan; es bleibt nur
  **Abmelden**.
- Serverseitig antworten alle schreibenden Endpunkte (Zuweisung anlegen,
  ändern, löschen sowie Tauschbörse) mit **HTTP 423 Locked**.
- **Admins sind ausgenommen** und können weiterhin korrigieren; im Admin-Panel
  weist ein Hinweisstreifen auf die Sperre hin.
- Der Sperrzustand hängt an der aktiven Planungsperiode
  (`planning_periods.locked_at` / `lock_message`) — eine neue Periode startet
  automatisch wieder offen.

## Datenmodell: Wochenvorlage & Planungsperioden

Die Planung ist eine **Wochenvorlage**: Zuweisungen gelten pro Wochentag
(Montag–Freitag) und wiederholen sich jede Woche. Jede Vorlage gehört zu
einer **Planungsperiode** (z. B. Halbjahr):

- Es ist immer genau eine Periode aktiv; alle Eintragungen landen dort.
- „Neue Planungsperiode starten" (Admin-Panel) leert die Vorlage; die
  Zuweisungen der alten Periode bleiben in der Datenbank archiviert.
- Beim ersten Start nach dem Update werden vorhandene datumsbasierte
  Zuweisungen automatisch migriert (pro Bereich/Zeitslot/Wochentag wird
  der jüngste Eintrag übernommen).

## Datenbankstruktur

- **teachers**: Verschlüsselte Lehrerdaten
- **areas**: Aufsichtsbereiche mit Anzahl benötigter Aufsichten
- **time_slots**: Pausenzeiten mit Anzeigereihenfolge
- **planning_periods**: Planungsperioden (genau eine aktiv), inkl. Sperre der
  Eintragung (`locked_at`, `lock_message`)
- **supervision_assignments**: Zuweisungen pro Periode, Bereich, Zeitslot und Wochentag

## Troubleshooting

### Server startet nicht

- Prüfen ob Port 3000 verfügbar ist
- Node.js-Version prüfen (empfohlen: 18+)
- Abhängigkeiten neu installieren: `npm install`

### Anmeldung schlägt fehl (LDAP)

- LDAP-Verbindung direkt testen: `npm run ldap-test -- <benutzername> <passwort>`
- `LDAP_URL` erreichbar? (Firewall, Port 636 bei ldaps://)
- Bei interner CA: `LDAP_TLS_CA_PFAD` auf die CA-PEM-Datei setzen
- `LDAP_BIND_USER_TEMPLATE` prüfen (NetBIOS-Domäne bzw. UPN-Suffix korrekt?)

### Keine Lehrerdaten

- Lehrkräfte werden beim ersten LDAP-Login automatisch angelegt —
  ein separater Import ist nicht mehr nötig

### WebSocket-Verbindung fehlgeschlagen

- Firewall-Einstellungen prüfen
- Proxy-Konfiguration für WebSocket-Unterstützung

## Support

Bei Problemen oder Fragen:

1. Server-Logs prüfen
2. Browser-Konsole auf Fehler überprüfen
3. Netzwerk-Verbindung testen

## Lizenz

Dieses Projekt wurde für den internen Schulgebrauch entwickelt.
