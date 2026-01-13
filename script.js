let isPlaying = true
while(isPlaying){
  let toGuess = Math.floor(Math.random() * 100 + 1)
  let attempts = Number(prompt("Enter attemps ?"))
  if(attempts != NaN && attempts > 0){
    guessLogic(toGuess, attempts)
  }else{/// 
    alert("Invaild Input !!😒")
  }
  isPlaying = confirm("Wanna play again..?")
}
function guessLogic(target, chances){
  while(chances != 0){
    let input = Number(prompt("chance you have" + chances + "\n Enter Your Guess ?"))
    console.log(input);
    
    if(input != NaN, input >= 0){
      if(input == target){
        alert("Congratulations You Win 🥳")
        return;
      }else if(input > target){
        alert("Too High 🤓!!")
      }else if (input < target){
        alert("Too Low 😅!!")
      }
      else{
        alert("Invaild Input !! 😒")
        return;
      }
      chances--     
    }
  }
    alert("chance over !! \n You looosee...😛")

}
