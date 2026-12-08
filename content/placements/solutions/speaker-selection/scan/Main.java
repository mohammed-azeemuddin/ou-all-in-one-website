import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] rating = new long[n];
        int[] topic = new int[n];
        for (int i = 0; i < n; i++) {
            rating[i] = sc.nextLong();
            topic[i] = sc.nextInt();
        }
        int k = sc.nextInt();
        int q = sc.nextInt();

        boolean[] taken = new boolean[n];
        HashMap<Integer, Integer> used = new HashMap<>();   // topic -> speakers chosen with it
        long total = 0;
        for (int round = 0; round < k; round++) {
            // Scan everyone for the best speaker whose topic still has room.
            int pick = -1;
            for (int i = 0; i < n; i++)
                if (!taken[i] && used.getOrDefault(topic[i], 0) < q && (pick == -1 || rating[i] > rating[pick]))
                    pick = i;
            if (pick == -1) break;                          // nobody left who is allowed
            taken[pick] = true;
            used.put(topic[pick], used.getOrDefault(topic[pick], 0) + 1);
            total += rating[pick];
        }
        System.out.println(total);
    }
}
