import java.util.*;

public class Main {
    static List<List<Integer>> groups = new ArrayList<>();
    static int total, best;

    // families before idx are decided; front = weight in the front so far
    static void choose(int idx, int front) {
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
        Map<Integer, List<Integer>> families = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            int f = sc.nextInt(), w = sc.nextInt();
            families.computeIfAbsent(f, k -> new ArrayList<>()).add(w);
            total += w;
        }
        groups.addAll(families.values());
        best = total;
        choose(0, 0);
        System.out.println(best);
    }
}
