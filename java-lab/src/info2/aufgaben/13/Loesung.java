import java.util.ArrayList;

class Beet {
    static boolean nimm(ArrayList<Integer> beet, int nummer) {
        return beet.remove(Integer.valueOf(nummer)); //@1
    }

    static int jaete(ArrayList<Integer> beet, int nummer) {
        int anzahl = 0;
        while (nimm(beet, nummer)) { //@2
            anzahl++;
        }
        return anzahl;
    }

    static ArrayList<Integer> mische(ArrayList<Integer> a, ArrayList<Integer> b) {
        ArrayList<Integer> neu = new ArrayList<>(); //@3
        for (int i = 0; i < Math.max(a.size(), b.size()); i++) { //@4
            if (i < a.size()) neu.add(a.get(i)); //@5
            if (i < b.size()) neu.add(b.get(i));
        }
        return neu;
    }
}

class Main {
    public static void main(String[] args) {
        ArrayList<Integer> beet = new ArrayList<>();
        beet.add(7);
        beet.add(1);
        beet.add(7);
        System.out.println(Beet.nimm(beet, 1) + " " + beet); // true [7, 7]
        System.out.println(Beet.jaete(beet, 7) + " " + beet); // 2 []
    }
}
