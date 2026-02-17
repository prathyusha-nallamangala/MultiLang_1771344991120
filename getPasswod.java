public class Bad {

    public static void main(String[] args) {
        String password = "root123"; // Hardcoded credential

        int a = 10 / 0; // Bug: division by zero

        if (true) {
            System.out.println("Always true"); // Code smell
        }
    }
}
