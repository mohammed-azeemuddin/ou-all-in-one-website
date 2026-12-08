import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long L = sc.nextLong();
        long[] width = new long[n];
        for (int i = 0; i < n; i++) width[i] = sc.nextLong();

        // take[i] = 1 means cloth i is hung. Counting take up in binary lists every group of clothes.
        int[] take = new int[n];
        int best = 0;
        while (true) {
            long total = 0;
            int count = 0;
            for (int i = 0; i < n; i++)
                if (take[i] == 1) { total += width[i]; count++; }
            if (count > best && total + count + 1 <= L)   // widths plus count + 1 clips
                best = count;
            int i = 0;                                     // move on to the next group
            while (i < n && take[i] == 1) take[i++] = 0;
            if (i == n) break;                             // tried every group
            take[i] = 1;
        }
        System.out.println(best);
    }
}
