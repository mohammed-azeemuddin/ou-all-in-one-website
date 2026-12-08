import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] s = new long[n], e = new long[n];
        for (int i = 0; i < n; i++) {
            s[i] = sc.nextLong();
            e[i] = sc.nextLong();
        }
        long R = sc.nextLong(), B = sc.nextLong();

        int count = 0;
        long[] need = new long[n];   // bonus stickers each helpable customer still needs
        int m = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] >= R) count++;                              // already has enough
            else if (R - s[i] <= e[i]) need[m++] = R - s[i];     // can be helped within the personal limit
        }

        boolean[] used = new boolean[m];
        while (true) {
            int pick = -1;
            for (int i = 0; i < m; i++)                          // scan everyone for the cheapest customer not helped yet
                if (!used[i] && (pick == -1 || need[i] < need[pick])) pick = i;
            if (pick == -1 || need[pick] > B) break;             // nobody left, or even the cheapest is too expensive
            used[pick] = true;
            B -= need[pick];
            count++;
        }
        System.out.println(count);
    }
}
