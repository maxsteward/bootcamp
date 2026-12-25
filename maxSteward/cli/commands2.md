
➜  cli git:(main) ✗ touch commands2.md
➜  cli git:(main) ✗ mkdir drinks
➜  cli git:(main) ✗ cd drinks
➜  drinks git:(main) ✗ mkdir Smoothies FrozenDrinks IcedSpecialtyDrinks
➜  drinks git:(main) ✗ ls
FrozenDrinks        IcedSpecialtyDrinks Smoothies
➜  drinks git:(main) ✗ mv Smoothies PowerSmoothies
➜  drinks git:(main) ✗ ls
FrozenDrinks        IcedSpecialtyDrinks PowerSmoothies
➜  drinks git:(main) ✗ cd PowerSmoothies 
➜  PowerSmoothies git:(main) ✗ touch PeachAndBlueberry.txt
➜  PowerSmoothies git:(main) ✗ touch GreenPassion.txt
➜  PowerSmoothies git:(main) ✗ touch Superfruit.txt
➜  PowerSmoothies git:(main) ✗ cd FrozenDrinks
cd: no such file or directory: FrozenDrinks
➜  PowerSmoothies git:(main) ✗ cd ..
➜  drinks git:(main) ✗ ls
FrozenDrinks        IcedSpecialtyDrinks PowerSmoothies
➜  drinks git:(main) ✗ cd FrozenDrinks
➜  FrozenDrinks git:(main) ✗ touch Lemonade.html
➜  FrozenDrinks git:(main) ✗ touch Caramel.html
➜  FrozenDrinks git:(main) ✗ touch Mocha.html
➜  FrozenDrinks git:(main) ✗ cd ..
➜  drinks git:(main) ✗ cd IcedSpecialtyDrinks 
➜  IcedSpecialtyDrinks git:(main) ✗ touch CaramelLatte.css
➜  IcedSpecialtyDrinks git:(main) ✗ touch ChaiTeaLatte.css
➜  IcedSpecialtyDrinks git:(main) ✗ touch CaffeMocha.css
➜  IcedSpecialtyDrinks git:(main) ✗ touch CaffeLatte.css
➜  IcedSpecialtyDrinks git:(main) ✗ rm CaffeLatte.css
➜  IcedSpecialtyDrinks git:(main) ✗ cd ..
➜  drinks git:(main) ✗ cd ..