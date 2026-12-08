import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int r = sc.nextInt();
        int c = sc.nextInt();
        // Store the whole grid.
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = sc.nextInt();

        int best = 0, answer = -1;      // -1 stays if the grid has no 1s
        for (int i = 0; i < r; i++) {
            int ones = 0;
            for (int x : grid[i]) ones += x;
            if (ones > best) {          // strictly more, so ties keep the smaller row
                best = ones;
                answer = i + 1;
            }
        }
        System.out.println(answer);
    }
}
