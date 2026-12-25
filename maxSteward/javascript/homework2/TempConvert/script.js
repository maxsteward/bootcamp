
let C = prompt("Enter temperature in Celsius: ");
let F = (C * 9/5) + 32;


if(F >= 90)

    {
    alert("super hot")
    }

else if(F < 90 && F >= 80)

    {
    alert("hot")
    }

else if (F < 80 && F >= 65)
    {
    alert("perfect")
    }

else if (F < 65 && F >=45)
    {
    alert("chilly")
    }

else 
    {
    alert("It's COLD!")
        
    }



