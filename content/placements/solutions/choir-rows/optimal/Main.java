import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), w = sc.nextInt();
        long g = sc.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();
        Arrays.sort(h);

        int rows = 0;
        int i = 0;             // next unused student in sorted order
        long need = 0;         // smallest height allowed in the next row
        while (true) {
            // Skip students too short for the next row.
            while (i < n && h[i] < need) i++;
            if (i + w > n) break;            // not enough students left for a full row
            rows++;
            need = h[i + w - 1] + g;         // tallest in this row, plus the gap
            i += w;
        }
        System.out.println(rows);
    }
}
