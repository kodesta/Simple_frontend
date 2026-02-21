//1
let laptop = ['Dell', 'Lenovo', 'HP', 'Asus', 'Samsung', 'Toshiba'];

let frui =['Apple', 'Orange', 'Peach', 'Pineapple', 'Lemon', 'Grapes'];

function laptops(){
    for (let i = 0; i < laptop.length; i++) {
        let li = document.createElement('li');
        li.textContent = laptop[i];
        document.getElementById('laps').appendChild(li);
        
    }
}
laptops()

function fruit(){
    for(let i=0;i<frui.length;i++){
    let fr = document.createElement('li');
    fr.textContent = frui[i];
    document.getElementById('fruits').appendChild(fr);
    }
}
fruit()