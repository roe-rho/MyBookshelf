class Etikettenrolle {

    static int entferneDoppelte(int[] rolle) {
        if (rolle == null || rolle.length == 0) return 0; //@1
        int schreibe = 1; //@2
        for (int lese = 1; lese < rolle.length; lese++) {
            if (rolle[lese] != rolle[schreibe - 1]) { //@3
                rolle[schreibe] = rolle[lese]; //@4
                schreibe++;
            }
        }
        for (int i = schreibe; i < rolle.length; i++) { //@5
            rolle[i] = 0;
        }
        return schreibe; //@6
    }

    public static void main(String[] args) {
        int[] rolle = {3, 3, 5, 8, 8, 8};
        System.out.println(entferneDoppelte(rolle)); // 3
        for (int x : rolle) System.out.print(x + " "); // 3 5 8 0 0 0
        System.out.println();
    }
}
