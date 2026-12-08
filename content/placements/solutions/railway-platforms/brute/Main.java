import java.util.*;

public class Main {
    // "HH:MM" -> minutes since midnight
    static int minutes(String t) {
        return Integer.parseInt(t.substring(0, 2)) * 60 + Integer.parseInt(t.substring(3, 5));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = minutes(sc.next());
            dep[i] = minutes(sc.next());
        }

        // The busiest moment is some train's arrival: count the trains present then.
        int best = 0;
        for (int i = 0; i < n; i++) {
            int present = 0;
            for (int j = 0; j < n; j++)
                if (arr[j] <= arr[i] && arr[i] <= dep[j]) present++;
            best = Math.max(best, present);
        }
        System.out.println(best);
    }
}
