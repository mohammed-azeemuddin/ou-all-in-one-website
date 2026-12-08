import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[][] speakers = new long[n][2];     // {rating, topic}
        for (int i = 0; i < n; i++) {
            speakers[i][0] = sc.nextLong();
            speakers[i][1] = sc.nextLong();
        }
        int k = sc.nextInt();
        int q = sc.nextInt();

        // Best ratings first.
        Arrays.sort(speakers, (a, b) -> Long.compare(b[0], a[0]));

        HashMap<Long, Integer> used = new HashMap<>();   // topic -> speakers chosen with it
        long total = 0;
        int chosen = 0;
        for (long[] s : speakers) {
            if (chosen == k) break;                      // no seats left
            int count = used.getOrDefault(s[1], 0);
            if (count < q) {                             // this topic still has room
                used.put(s[1], count + 1);
                total += s[0];
                chosen++;
            }
        }
        System.out.println(total);
    }
}
