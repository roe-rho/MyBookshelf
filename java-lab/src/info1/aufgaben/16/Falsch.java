import java.util.Scanner;

class Tresor {
    static int oeffne(Scanner scan, String code) { int n = 0; while (n <= 3) { n++; String e = scan.nextLine(); if (e.toLowerCase().equals(code.toLowerCase())) return n; } return -1; }
}
