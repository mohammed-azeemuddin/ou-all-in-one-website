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
        long need = r * u, total = 0;
        int answer = 0;                          // stays 0 if all houses are not enough
        for (int i = 0; i < n; i++) {
            total += food[i];                    // running total of houses 1..i+1
            if (total >= need) { answer = i + 1; break; }
        }
        System.out.println(answer);
    }
}
