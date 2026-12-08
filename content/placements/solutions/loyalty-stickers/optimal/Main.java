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
        int k = 0;
        for (int i = 0; i < n; i++) {
            if (s[i] >= R) count++;                              // already has enough
            else if (R - s[i] <= e[i]) need[k++] = R - s[i];     // can be helped within the personal limit
        }

        Arrays.sort(need, 0, k);                                 // cheapest customers first
        for (int i = 0; i < k; i++) {
            if (need[i] > B) break;
            B -= need[i];
            count++;
        }
        System.out.println(count);
    }
}
