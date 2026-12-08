import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] a = new int[n];
        int largest = 0;
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
            largest = Math.max(largest, a[i]);
        }

        // Every XOR of numbers below 2^b is also below 2^b, so size the table to the largest number.
        int size = 1;
        while (size <= largest) size *= 2;

        final int INF = n + 1;
        int[] fewest = new int[size];    // fewest[v] = fewest numbers whose XOR is v
        Arrays.fill(fewest, INF);
        fewest[0] = 0;                   // choosing nothing gives 0
        for (int x : a) {
            // 0/1 knapsack: build the new row from the old one so x is used at most once.
            int[] old = fewest.clone();
            for (int v = 0; v < size; v++)
                fewest[v ^ x] = Math.min(fewest[v ^ x], old[v] + 1);
        }

        int answer = 0;
        for (int v = 0; v < size; v++)
            if (fewest[v] <= n / 2) answer = v;
        System.out.println(answer);
    }
}
