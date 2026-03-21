//1
document.addEventListener(DOMContentLoaded, function(){




let laptop = ['Dell', 'Lenovo', 'HP', 'Asus', 'Samsung', 'Toshiba'];

let fruit =['Apple', 'Orange', 'Peach', 'Pineapple', 'Lemon', 'Grapes'];

function laptops(){
    const laptops = document.getElementById('laps');
   laptop.forEach(element => {
     let li = document.createElement('li');
        li.textContent = element;
       laptops.appendChild(li);
    
   });
       
        
    }

laptops()

function fruit(){
    for(let i=0;i<frui.length;i++){
    let fr = document.createElement('li');
    fr.textContent = fruit[i];
    document.getElementById('fruits').appendChild(fr);
    }
}
fruit()

});