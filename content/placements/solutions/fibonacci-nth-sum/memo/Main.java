import java.util.*;

public class Main {
    static long[] memo = new long[100];       // memo[i] = F(i), 0 while unknown

    static long fib(int i) {
        if (i <= 2) return 1;
        if (memo[i] == 0) memo[i] = fib(i - 1) + fib(i - 2);   // work it out only once
        return memo[i];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long total = 0;
        for (int i = 1; i <= n; i++) total += fib(i);
        System.out.println(fib(n) + " " + total);
    }
}
