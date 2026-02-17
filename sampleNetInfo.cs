using System;

class Bad {
    static void Main() {
        string password = "admin"; // Hardcoded password

        int[] arr = new int[5];
        Console.WriteLine(arr[10]); // Index out of range

        if (true) { } // Empty block
    }
}
