class JTests {
    public static void main(String[] args) {
        Orchidee a = new Orchidee("Vanda", null), b = new Orchidee("Lila", a), c = new Orchidee("Blau", a), d = new Orchidee("Nachtblau", c), e = new Orchidee("Vanda", null), f = new Orchidee("Eisblau", d);
        JT.eq("generation: gekauft§generation: bought", 0, () -> a.generation());
        JT.eq("generation: drei Schritte§generation: three steps", 3, () -> f.generation());
        JT.eq("urahnin über mehrere Schritte§urahnin over several steps", true, () -> f.urahnin() == a);
        JT.eq("urahnin einer gekauften Pflanze§urahnin of a bought plant", true, () -> e.urahnin() == e);
        JT.eq("stammtVon: Großmutter§stammtVon: grandmother", true, () -> d.stammtVon(a));
        JT.eq("stammtVon: umgekehrt nicht§stammtVon: not the other way round", false, () -> a.stammtVon(d));
        JT.eq("stammtVon: nicht von sich selbst§stammtVon: not from itself", false, () -> d.stammtVon(d));
        JT.eq("stammtVon: anderer Topf mit gleichem Namen§stammtVon: another pot with the same name", false, () -> b.stammtVon(e));
        JT.eq("stammtVon(null)§stammtVon(null)", false, () -> b.stammtVon(null));
        JT.eq("Gemeinsame von Schwesterlinien§Common one of sister lines", true, () -> f.naechsteGemeinsame(b) == a);
        JT.eq("Gemeinsame: eine ist die Ahnin der anderen§Common one: one is the ancestor of the other", true, () -> c.naechsteGemeinsame(f) == c && f.naechsteGemeinsame(c) == c);
        JT.eq("Gemeinsame mit sich selbst§Common one with itself", true, () -> d.naechsteGemeinsame(d) == d);
        JT.eq("Keine gemeinsame§No common one", true, () -> f.naechsteGemeinsame(e) == null);
    }
}
