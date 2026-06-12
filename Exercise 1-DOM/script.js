const genButton = document.getElementById('genButton');
const resetButton = document.getElementById('resetButton');
const spellArea =document.getElementById('spellArea');
const ingridientsList = document.getElementById('ingredientsList');

const ingredients = Array.from(ingridientsList.getElementsByTagName('li')).map(li=>li.textContent);

let countdownInterval=null;

function getRandomColor(){
    const letters = 'ABCDEF01233456789';
    let color = '#';
    for (let i = 0; i<6;i++){
        color+=letters[Math.floor(Math.random()*16)];

    }
    return color
}

genButton.addEventListener('click',()=>{
    clearInterval(countdownInterval);

    let countdownValue = 3;
    spellArea.textContent = countdownValue;
    spellArea.style.backgroundColor = '#ffffff';

    countdownInterval = setInterval(() =>{
        countdownValue--;
        if (countdownValue >0){

        }else{
            clearInterval(countdownInterval);

            const randomIndex = Math.floor(Math.random() * ingredients.length);
            const chosenIngredients = ingredients[randomIndex];

            spellArea.textContent = `${chosenIngredients} spell`;
            spellArea.style.backgroundColor = getRandomColor();
        }
    },1000);
});
resetButton.addEventListener('click', ()=>{
    clearInterval(countdownInterval);
    spellArea.textContent = "your magic awaits...";
    spellArea.style.backgroundColor = '#ffffff';
});