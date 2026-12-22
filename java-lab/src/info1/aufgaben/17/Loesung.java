class Ofenliste {

    static double heisseste(String liste) {
        double max = -300.0; //@1
        if (liste == null) return max;
        String[] eintraege = liste.split(";"); //@2
        for (int i = 0; i < eintraege.length; i++) {
            String[] teile = eintraege[i].split(" ");
            if (teile.length != 2) continue; //@3
            double grad;
            if (teile[1].equals("C")) { //@4
                grad = Double.parseDouble(teile[0]);
            } else if (teile[1].equals("F")) {
                grad = (Double.parseDouble(teile[0]) - 32) * 5 / 9; //@5
            } else {
                continue; //@6
            }
            if (grad > max) max = grad;
        }
        return max;
    }

    public static void main(String[] args) {
        System.out.println(heisseste("180 C;392 F;175.5 C")); // 200.0
    }
}
