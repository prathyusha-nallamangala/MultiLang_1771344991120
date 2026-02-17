#include <iostream>
using namespace std;

int main() {
    int *ptr = new int[10];
    ptr[10] = 5; // Buffer overflow

    int x;
    cout << x; // Uninitialized variable

    delete[] ptr;
    return 0;
}
