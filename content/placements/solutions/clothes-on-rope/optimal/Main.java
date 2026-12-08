import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long L = sc.nextLong();
        long[] width = new long[n];
        for (int i = 0; i < n; i++) width[i] = sc.nextLong();
        Arrays.sort(width);                        // narrowest first

        long used = 1;                             // the first clip
        int count = 0;
        for (int i = 0; i < n; i++) {
            if (used + width[i] + 1 > L) break;    // this cloth and its right clip
            used += width[i] + 1;
            count++;
        }
        System.out.println(count);
    }
}
