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

        // Try every group of helpable customers. chosen works like a binary counter:
        // 0 0 0, 0 0 1, 0 1 0, ... until every group has been tried.
        int[] chosen = new int[m];
        int most = 0;
        while (true) {
            long cost = 0;
            int size = 0;
            for (int i = 0; i < m; i++)
                if (chosen[i] == 1) { cost += need[i]; size++; }
            if (cost <= B) most = Math.max(most, size);
            int i = m - 1;
            while (i >= 0 && chosen[i] == 1) chosen[i--] = 0;
            if (i < 0) break;                                    // tried every group
            chosen[i] = 1;
        }
        System.out.println(count + most);
    }
}
