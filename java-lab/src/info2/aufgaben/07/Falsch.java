class Etikett { private static int nummer; private String text; private static Etikett neu; Etikett(String t) { nummer++; text = t; neu = this; } Etikett(Etikett v) { this(v.text); nummer++; } int getNummer() { return nummer; } String getText() { return text; }
 String getCode() { return "E-00" + nummer; } static int getAnzahl() { return nummer; } static Etikett getNeuestes() { return neu; } }
