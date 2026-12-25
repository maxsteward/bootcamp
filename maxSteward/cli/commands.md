➜  desktop cd bootcamp
➜  bootcamp cd cli
cd: no such file or directory: cli
➜  bootcamp ls
maxSteward
➜  bootcamp cd maxSteward
➜  maxSteward git:(main) ls
cli     gitTest
➜  maxSteward git:(main) cd cli
➜  cli git:(main) touch commands.md
➜  cli git:(main) ✗ ls
commands.md cookies     fruit       fruit2      sugar
➜  cli git:(main) ✗ mkdir soups
➜  cli git:(main) ✗ cd soups
➜  soups git:(main) ✗ touch ChickenNoodle.html
➜  soups git:(main) ✗ touch BakedPotato.css
➜  soups git:(main) ✗ mkdir js
➜  soups git:(main) ✗ cd js
➜  js git:(main) ✗ pwd
/Users/maxsteward/desktop/bootcamp/maxSteward/cli/soups/js
➜  js git:(main) ✗ cd ..
➜  soups git:(main) ✗ touch CreamyTomato.js
➜  soups git:(main) ✗ mv CreamyTomato.js ~/desktop/bootcamp/maxSteward/cli/soups/js
➜  soups git:(main) ✗ cd js
➜  js git:(main) ✗ ls
CreamyTomato.js
➜  js git:(main) ✗ cd ..
➜  soups git:(main) ✗ ls
BakedPotato.css    ChickenNoodle.html js
➜  soups git:(main) ✗ touch readme.txt
➜  soups git:(main) ✗ cd js
➜  js git:(main) ✗ cd soups
cd: no such file or directory: soups
➜  js git:(main) ✗ cd soups
cd: no such file or directory: soups
➜  js git:(main) ✗ cd ..
➜  soups git:(main) ✗ rm readme.txt
➜  soups git:(main) ✗ ls
BakedPotato.css    ChickenNoodle.html js
➜  soups git:(main) ✗ cd js
➜  js git:(main) ✗ ls
CreamyTomato.js
➜  js git:(main) ✗ mv CreamyTomato.js BroccoliCheddar.js
➜  js git:(main) ✗ ls
BroccoliCheddar.js
➜  js git:(main) ✗ cd ..