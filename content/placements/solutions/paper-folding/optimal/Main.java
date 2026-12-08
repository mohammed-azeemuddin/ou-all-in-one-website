import java.util.*;

public class Main {
    static HashMap<List<Integer>, Long> memo = new HashMap<>();

    // cheapest way to fold this strip of stacked weights down to one square
    static long best(List<Integer> strip) {
        int len = strip.size();
        if (len == 1) return 0;
        Long saved = memo.get(strip);
        if (saved != null) return saved;

        long answer = Long.MAX_VALUE;
        for (int k = 1; k < len; k++) {             // fold between square k - 1 and square k
            List<Integer> left = new ArrayList<>(strip.subList(0, k));
            List<Integer> right = new ArrayList<>(strip.subList(k, len));
            long cost = 0;
            List<Integer> rest;
            if (left.size() <= right.size()) {      // lift the left side onto the right
                for (int x : left) cost += x;
                for (int d = 0; d < left.size(); d++) right.set(d, right.get(d) + left.get(left.size() - 1 - d));
                rest = right;
            } else {                                // lift the right side onto the left
                for (int x : right) cost += x;
                for (int d = 0; d < right.size(); d++) {
                    int pos = left.size() - 1 - d;
                    left.set(pos, left.get(pos) + right.get(d));
                }
                rest = left;
            }
            answer = Math.min(answer, cost + best(rest));
        }
        memo.put(strip, answer);
        return answer;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        List<Integer> w = new ArrayList<>();
        for (int i = 0; i < n; i++) w.add(sc.nextInt());
        System.out.println(best(w));
    }
}
