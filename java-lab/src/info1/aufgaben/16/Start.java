import java.util.Scanner;

class Tresor {

    static int oeffne(Scanner scan, String code) {
        // Dein Code
        return 0;
    }

    public static void main(String[] args) {
        // Mit new Scanner(System.in) lesen Sie stattdessen aus dem Reiter "Eingabe"
        Scanner scan = new Scanner("zimt\n\nvanille42\n");
        System.out.println(oeffne(scan, "vanille42")); // erwartet: 2
    }
}
