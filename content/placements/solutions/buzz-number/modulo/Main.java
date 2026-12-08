import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();    // up to 10^18 fits in long
        System.out.println(n % 10 == 7 || n % 7 == 0 ? "Buzz" : "Not Buzz");
    }
}
