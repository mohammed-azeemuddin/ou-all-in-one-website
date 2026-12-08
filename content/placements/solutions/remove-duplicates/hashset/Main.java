import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        HashSet<Long> seen = new HashSet<>();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (seen.add(x)) {                      // add returns true only the first time
                if (sb.length() > 0) sb.append(' ');
                sb.append(x);
            }
        }
        System.out.println(sb);
    }
}
