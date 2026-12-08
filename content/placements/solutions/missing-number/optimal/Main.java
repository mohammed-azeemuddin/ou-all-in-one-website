import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        long total = n * (n + 1) / 2;   // 1 + 2 + ... + N, can pass 32 bits
        long have = 0;
        for (int i = 0; i < n - 1; i++) have += sc.nextLong();
        System.out.println(total - have);
    }
}
