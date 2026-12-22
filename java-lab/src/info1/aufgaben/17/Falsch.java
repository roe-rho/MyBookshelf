class Ofenliste {
    static double heisseste(String l) { double m = 0; for (String e : l.split(";")) { String[] t = e.split(" "); double g = Double.parseDouble(t[0]); if (t[1].equals("F")) g = (g - 32) * (5 / 9); if (g > m) m = g; } return m; }
}
