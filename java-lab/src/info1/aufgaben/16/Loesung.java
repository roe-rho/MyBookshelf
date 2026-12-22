import java.util.Scanner;

class Tresor {

    static int oeffne(Scanner scan, String code) {
        int versuche = 0; //@1
        do {
            String eingabe = scan.nextLine(); //@2
            if (eingabe.length() > 0) { //@3
                versuche++;
                if (eingabe.equals(code)) { //@4
                    return versuche;
                }
            }
        } while (versuche < 3); //@5
        return -1; //@6
    }

    public static void main(String[] args) {
        // Mit new Scanner(System.in) lesen Sie stattdessen aus dem Reiter "Eingabe"
        Scanner scan = new Scanner("zimt\n\nvanille42\n");
        System.out.println(oeffne(scan, "vanille42")); // 2
    }
}
