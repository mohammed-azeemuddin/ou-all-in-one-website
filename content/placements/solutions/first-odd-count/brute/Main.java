import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        String[] colours = new String[n];
        for (int i = 0; i < n; i++) colours[i] = sc.next();

        String answer = "All are even";
        for (int i = 0; i < n; i++) {
            // Scan the whole list to count this colour.
            int count = 0;
            for (int j = 0; j < n; j++)
                if (colours[j].equals(colours[i])) count++;
            if (count % 2 == 1) {
                answer = colours[i];        // the first odd colour we meet appeared first
                break;
            }
        }
        System.out.println(answer);
    }
}
