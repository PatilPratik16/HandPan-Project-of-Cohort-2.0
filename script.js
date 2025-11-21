let tone = document.querySelectorAll(".tone");

let audio = new Audio();

tone.forEach((tone) => {
  tone.addEventListener("click", (e) => {
    // console.log(e.target.classList);
    // console.log(e.target.classList.value);
    let toneClass = e.target.classList.value;
    let toneArray = toneClass.split(" ");
    let toneName = toneArray[1];
 
    console.log(toneName);   
 
    if(e.target.classList.value.includes(toneName)){
        audio.src = `./${toneName}.mp3`;
        audio.play();
    }

  });
});
