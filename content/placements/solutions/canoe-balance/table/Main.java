import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        Map<Integer, List<Integer>> families = new TreeMap<>();
        int total = 0;
        for (int i = 0; i < n; i++) {
            int f = sc.nextInt(), w = sc.nextInt();
            families.computeIfAbsent(f, k -> new ArrayList<>()).add(w);
            total += w;
        }
        boolean[] reach = new boolean[total + 1];   // reach[f] = can the front weigh exactly f so far?
        reach[0] = true;
        for (List<Integer> ws : families.values()) {
            boolean[] next = reach.clone();         // nobody from this family in front
            for (int w : ws)                        // or exactly one member
                for (int f = 0; f + w <= total; f++)
                    if (reach[f]) next[f + w] = true;
            reach = next;
        }
        int best = total;
        for (int f = 0; f <= total; f++)
            if (reach[f]) best = Math.min(best, Math.abs(total - 2 * f));
        System.out.println(best);
    }
}
