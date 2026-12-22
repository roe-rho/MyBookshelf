import java.util.ArrayList;

class Beet {
    static boolean nimm(ArrayList<Integer> beet, int nummer) {
        // Dein Code
        return false;
    }

    static int jaete(ArrayList<Integer> beet, int nummer) {
        // Dein Code
        return 0;
    }

    static ArrayList<Integer> mische(ArrayList<Integer> a, ArrayList<Integer> b) {
        // Dein Code
        return a;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Integer> beet = new ArrayList<>();
        beet.add(7);
        beet.add(1);
        beet.add(7);
        System.out.println(Beet.nimm(beet, 1) + " " + beet); // erwartet: true [7, 7]
        System.out.println(Beet.jaete(beet, 7) + " " + beet); // erwartet: 2 []
    }
}
