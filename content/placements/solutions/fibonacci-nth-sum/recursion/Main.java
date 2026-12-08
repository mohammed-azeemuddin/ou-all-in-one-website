import java.util.*;

public class Main {
    // straight from the definition
    static long fib(int n) {
        if (n <= 2) return 1;
        return fib(n - 1) + fib(n - 2);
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
