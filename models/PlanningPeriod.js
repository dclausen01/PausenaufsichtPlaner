const database = require('../config/database');

/**
 * Planungsperioden (z. B. Halbjahre): Die Wochenvorlage gehört immer zu genau
 * einer aktiven Periode. "Alle Aufsichten zurücksetzen" heißt jetzt: neue
 * Periode starten — die alten Zuweisungen bleiben unter der bisherigen
 * Periode als Archiv erhalten.
 */
class PlanningPeriod {
    /** Hinweistext, wenn der Admin beim Stoppen keinen eigenen Text hinterlegt. */
    static DEFAULT_LOCK_MESSAGE = 'Ab jetzt bitte Pausenaufsichten bei WebUntis beachten';

    /** Damit das Hinweisschild lesbar bleibt, wird der Text gekürzt. */
    static MAX_LOCK_MESSAGE_LENGTH = 300;

    static async getActive() {
        const rows = await database.query(
            'SELECT * FROM planning_periods WHERE is_active = 1 ORDER BY id DESC LIMIT 1'
        );
        return rows.length > 0 ? rows[0] : null;
    }

    static async list() {
        return database.query('SELECT * FROM planning_periods ORDER BY id DESC');
    }

    /**
     * Startet eine neue aktive Periode; alle bisherigen werden deaktiviert.
     * Ohne Namen wird "Planung ab <Datum>" verwendet.
     */
    static async create(name) {
        const periodName = (name && String(name).trim()) ||
            `Planung ab ${new Date().toLocaleDateString('de-DE')}`;

        await database.run('UPDATE planning_periods SET is_active = 0 WHERE is_active = 1');
        const result = await database.run(
            'INSERT INTO planning_periods (name, is_active) VALUES (?, 1)',
            [periodName]
        );

        const rows = await database.query('SELECT * FROM planning_periods WHERE id = ?', [result.id]);
        return rows[0];
    }

    /**
     * Stoppt die Eintragung für die aktive Periode: Lehrkräfte können danach
     * nichts mehr eintragen, ändern oder tauschen und sehen nur noch den
     * Hinweis (Standardtext, wenn der Admin keinen eigenen angibt).
     */
    static async lock(message) {
        const active = await this.ensureActive();
        const text = ((message && String(message).trim()) || PlanningPeriod.DEFAULT_LOCK_MESSAGE)
            .slice(0, PlanningPeriod.MAX_LOCK_MESSAGE_LENGTH);

        await database.run(
            'UPDATE planning_periods SET locked_at = CURRENT_TIMESTAMP, lock_message = ? WHERE id = ?',
            [text, active.id]
        );

        return this.getActive();
    }

    /** Gibt die Eintragung wieder frei. */
    static async unlock() {
        const active = await this.ensureActive();

        await database.run(
            'UPDATE planning_periods SET locked_at = NULL, lock_message = NULL WHERE id = ?',
            [active.id]
        );

        return this.getActive();
    }

    /**
     * Sperrzustand der aktiven Periode in der Form, die Clients erwarten.
     * Ohne aktive Periode gilt "nicht gesperrt".
     */
    static async getLockState() {
        const active = await this.getActive();
        return PlanningPeriod.toLockState(active);
    }

    static toLockState(period) {
        if (!period || !period.locked_at) {
            return { locked: false, message: null, lockedAt: null };
        }
        return {
            locked: true,
            message: period.lock_message || PlanningPeriod.DEFAULT_LOCK_MESSAGE,
            lockedAt: period.locked_at
        };
    }

    /** Stellt sicher, dass eine aktive Periode existiert (Erstinstallation/Migration). */
    static async ensureActive() {
        const active = await this.getActive();
        if (active) return active;
        console.log('Keine aktive Planungsperiode gefunden — lege eine an');
        return this.create();
    }
}

module.exports = PlanningPeriod;
