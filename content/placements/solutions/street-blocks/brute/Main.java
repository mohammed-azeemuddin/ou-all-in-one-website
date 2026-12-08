import java.util.*;

public class Main {
    static int n, k, r;

    static boolean blocksOk(int[] colours) {
        // Split the street into blocks and check the count and the sizes.
        int count = 1, size = 1, smallest = Integer.MAX_VALUE;
        for (int i = 1; i < n; i++) {
            if (colours[i] == colours[i - 1]) size++;
            else { smallest = Math.min(smallest, size); count++; size = 1; }
        }
        smallest = Math.min(smallest, size);
        return count == r && smallest >= 2;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        k = sc.nextInt();
        r = sc.nextInt();

        // Count up like an odometer: 1 1 1, 1 1 2, ... lists every colouring in lexicographic order.
        int[] colours = new int[n];
        Arrays.fill(colours, 1);
        while (true) {
            if (blocksOk(colours)) {
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < n; i++) sb.append(colours[i]).append(i + 1 < n ? " " : "");
                System.out.println(sb);
                return;
            }
            int i = n - 1;
            while (i >= 0 && colours[i] == k) colours[i--] = 1;
            if (i < 0) break;               // tried every colouring
            colours[i]++;
        }
        System.out.println(-1);
    }
}
