import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        String[] colours = new String[n];
        HashMap<String, Integer> count = new HashMap<>();   // colour -> how many balloons have it
        for (int i = 0; i < n; i++) {
            colours[i] = sc.next();
            count.merge(colours[i], 1, Integer::sum);
        }

        String answer = "All are even";
        for (String c : colours) {      // walk in the original order
            if (count.get(c) % 2 == 1) {
                answer = c;
                break;
            }
        }
        System.out.println(answer);
    }
}
