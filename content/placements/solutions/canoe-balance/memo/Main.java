import java.util.*;

public class Main {
    static List<List<Integer>> groups = new ArrayList<>();
    static boolean[][] seen;       // seen[idx][front] = true if we already explored this state
    static int total, best;

    static void choose(int idx, int front) {
        if (seen[idx][front]) return;                    // we were here before: same future, skip it
        seen[idx][front] = true;
        if (idx == groups.size()) {
            best = Math.min(best, Math.abs(total - 2 * front));
            return;
        }
        choose(idx + 1, front);                          // nobody from this family sits in front
        for (int w : groups.get(idx)) choose(idx + 1, front + w);   // or exactly one member does
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        Map<Integer, TreeSet<Integer>> families = new TreeMap<>();   // equal weights act the same
        for (int i = 0; i < n; i++) {
            int f = sc.nextInt(), w = sc.nextInt();
            families.computeIfAbsent(f, k -> new TreeSet<>()).add(w);
            total += w;
        }
        for (TreeSet<Integer> ws : families.values()) groups.add(new ArrayList<>(ws));
        seen = new boolean[groups.size() + 1][total + 1];
        best = total;
        choose(0, 0);
        System.out.println(best);
    }
}
