import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long r = sc.nextLong();
        long u = sc.nextLong();
        int n = sc.nextInt();
        long[] food = new long[n];
        for (int i = 0; i < n; i++) food[i] = sc.nextLong();
        long need = r * u;
        int answer = 0;
        for (int k = 1; k <= n; k++) {           // try the first k houses
            long total = 0;
            for (int i = 0; i < k; i++) total += food[i];   // add them up from scratch
            if (total >= need) { answer = k; break; }
        }
        System.out.println(answer);
    }
}
