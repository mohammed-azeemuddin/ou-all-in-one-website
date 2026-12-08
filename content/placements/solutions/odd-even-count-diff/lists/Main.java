import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        List<Long> odds = new ArrayList<>(), evens = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x % 2 != 0) odds.add(x);    // odd number
            else evens.add(x);              // even number
        }
        System.out.println(odds.size() - evens.size());
    }
}
