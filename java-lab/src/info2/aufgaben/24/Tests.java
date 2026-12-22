class JTests {
    static void t(String name, int summe, int fehler, String... m) { JT.eq(name, new int[]{summe, fehler}, () -> { Ventil v = new Ventil(); int s = Anlage.giesse(v, m); return new int[]{s, v.getFehler()}; }); }
    public static void main(String[] args) {
        t("Alles gültig: {Summe, Fehler}§All valid: {sum, errors}", 350, 0, "200", "150");
        t("Nach einem kaputten Text geht es weiter§It goes on after a broken text", 350, 1, "200", "viel", "150");
        t("Leer, Komma, null, zu groß§Empty, comma, null, too big", 7, 4, "", "1,5", null, "99999999999", "7");
        t("Menge 0 ist erlaubt§Amount 0 is allowed", 0, 0, "0");
        t("Nichts zu gießen§Nothing to water", 0, 0);
        JT.eq("Ventil nach normalem Ablauf zu§Valve closed after a normal run", false, () -> { Ventil v = new Ventil(); Anlage.giesse(v, new String[]{"5"}); return v.istOffen(); });
        JT.raises("Negative Menge wirft IllegalArgumentException§Negative amount throws IllegalArgumentException", IllegalArgumentException.class, () -> Anlage.giesse(new Ventil(), new String[]{"100", "-5", "abc"}));
        JT.eq("Text der Exception§Text of the exception", "Negative Menge: -5", () -> { try { Anlage.giesse(new Ventil(), new String[]{"-5"}); return "keine Exception"; } catch (IllegalArgumentException e) { return e.getMessage(); } });
        JT.eq("Negative Menge zählt nicht als Textfehler, Ventil zu§Negative amount is no text error, valve closed", new Object[]{0, false}, () -> { Ventil v = new Ventil(); try { Anlage.giesse(v, new String[]{"-5"}); return "keine Exception"; } catch (IllegalArgumentException e) { } return new Object[]{v.getFehler(), v.istOffen()}; });
        JT.eq("Zu viel Druck: Exception kommt durch, Ventil zu§Too much pressure: exception gets through, valve closed", new Object[]{"Zu viel Druck", false}, () -> { Ventil v = new Ventil(); try { Anlage.giesse(v, new String[]{"100", "6000"}); return "keine Exception"; } catch (ArithmeticException e) { return new Object[]{e.getMessage(), v.istOffen()}; } });
    }
}
