class JTests {
    static Kurs k(int plaetze, String... p) throws KursException { Kurs k = new Kurs("Brot", plaetze); for (String x : p) k.anmelden(x); return k; }
    interface Tun { void run() throws Exception; }
    static String text(Tun t) throws Exception { try { t.run(); return "keine Exception"; } catch (KursException e) { return e.getMessage(); } }
    static Kursbuch b() { Kursbuch b = new Kursbuch(); b.neu("Brot", 2); b.neu("Torten", 5); b.neu("Kekse", 2); return b; }
    public static void main(String[] args) {
        JT.eq("anmelden: Platz, dann Warteliste§anmelden: place, then waiting list", new Object[]{true, false, "Brot 1/1 +1"}, () -> { Kurs k = new Kurs("Brot", 1); boolean a = k.anmelden("Ida"), b = k.anmelden("Ben"); return new Object[]{a, b, "" + k}; });
        JT.eq("anmelden: schon Teilnehmer§anmelden: already a participant", "Doppelt: Ida", () -> text(() -> k(3, "Ida", "Ida")));
        JT.eq("anmelden: schon auf der Warteliste§anmelden: already on the waiting list", "Doppelt: Ben", () -> text(() -> k(1, "Ida", "Ben", "Ben")));
        JT.eq("abmelden: die erste Wartende rückt nach§abmelden: the first one waiting moves up", new Object[]{"Kim", "Udo", "Brot 1/1"}, () -> { Kurs k = k(1, "Ida", "Kim", "Udo"); String a = k.abmelden("Ida"), b = k.abmelden("Kim"); return new Object[]{a, b, "" + k}; });
        JT.eq("abmelden ohne Warteliste§abmelden without a waiting list", new Object[]{null, "Brot 1/3"}, () -> { Kurs k = k(3, "Ida", "Ben"); String a = k.abmelden("Ida"); return new Object[]{a, "" + k}; });
        JT.eq("abmelden von der Warteliste§abmelden from the waiting list", new Object[]{null, "Brot 1/1 +1"}, () -> { Kurs k = k(1, "Ida", "Kim", "Udo"); String a = k.abmelden("Kim"); return new Object[]{a, "" + k}; });
        JT.eq("abmelden: unbekannt§abmelden: unknown", "Nicht dabei: Otto", () -> text(() -> k(1, "Ida").abmelden("Otto")));
        JT.eq("compareTo: freie Plätze, dann Name§compareTo: free places, then name", true, () -> { Kurs voll = k(1, "Ida"), leer = new Kurs("Alt", 4); return voll.compareTo(leer) < 0 && leer.compareTo(voll) > 0 && leer.compareTo(new Kurs("Neu", 4)) < 0; });
        JT.raises("neu: Name schon vergeben§neu: name already taken", IllegalArgumentException.class, () -> { b().neu("Brot", 9); return "keine Exception"; });
        JT.raises("neu: 0 Plätze§neu: 0 places", IllegalArgumentException.class, () -> { b().neu("Eis", 0); return "keine Exception"; });
        JT.eq("verarbeite: alles richtig§verarbeite: all correct", "0 [Brot 1/2, Kekse 0/2, Torten 0/5]", () -> { Kursbuch b = b(); int f = b.verarbeite(new String[]{"+;Brot;Ida", "+;Brot;Ben", "-;Brot;Ida"}); return f + " " + b.uebersicht(); });
        JT.eq("verarbeite: sechs Arten von Fehlern, danach geht es weiter§verarbeite: six kinds of errors, then it goes on", "6 [Brot 2/2, Kekse 0/2, Torten 0/5]", () -> { Kursbuch b = b(); int f = b.verarbeite(new String[]{"+;Brot;Ida", "+;Brot;Ida", "-;Brot;Otto", "+;Eis;Ida", "Unsinn", "*;Brot;Kim", "", "+;Brot;Ben"}); return f + " " + b.uebersicht(); });
        JT.eq("uebersicht: volle Kurse zuerst§uebersicht: full classes first", "[Kekse 2/2 +1, Brot 0/2, Torten 0/5]", () -> { Kursbuch b = b(); b.verarbeite(new String[]{"+;Kekse;A", "+;Kekse;B", "+;Kekse;C"}); return "" + b.uebersicht(); });
        JT.eq("uebersicht: leer§uebersicht: empty", "[]", () -> "" + new Kursbuch().uebersicht());
    }
}
