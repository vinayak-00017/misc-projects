#include <iostream>
#include <string>

using namespace std;

class Game
{
public:
    string title;
    string genre;
    int price;

    Game(string aTitle, string aGenre, int aPrice)
    {
        title = aTitle;
        genre = aGenre;
        price = aPrice;
    }
};

int fibo(int n)
{
    if (n <= 1)
    {
        return n;
    }
    else
    {
        return fibo(n - 1) + fibo(n - 2);
    }
}

int main()
{
    Game elden_ring("elden ring ", "RPG", 60);
    Game doom("Doom ", "FPS", 60);

    cout << elden_ring.genre << endl;
    cout << doom.title << endl;

    int price = doom.price - 40;

    while (price > 0)
    {
        cout << "yoo hoo" << endl;
        price--;
    }

    cout << fibo(6) << endl;
}