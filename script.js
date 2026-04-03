document.getElementById('getSound').addEventListener('click' ,function(){

    const animalName = document.getElementById("animalName").value;
    const Result =  document.getElementById("Result");
    
    
    switch(animalName){
 case "Dog":
    
    Result.innerHTML = "Woof Woof";
    break;
    
 case "Cat":
    
    Result.innerHTML = "Meow";
    break;
 case "Lion":
    Result.innerHTML = "Roar"
    break;
    default:

        Result.innerHTML = "Invalid"
    
    }
});