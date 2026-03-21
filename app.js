//1





let laptop = ['Dell', 'Lenovo', 'HP', 'Asus', 'Samsung', 'Toshiba'];

let fruit =['Apple', 'Orange', 'Peach', 'Pineapple', 'Lemon', 'Grapes'];

function laptops(){
    const laptops = document.getElementById('laps');
   laptop.forEach(element => {
     let li = document.createElement('li');
        li.textContent = element;
       laptops.appendChild(li);
    
   });
   console.log(laptops);
       fruits();
        
    }

laptops()

// fruit
function fruits(){
    const fruiti =document.getElementById('fruits');
fruit.forEach(el=>{
    let lis = document.createElement('li');
    lis.textContent = el;
    fruiti.appendChild(lis);
    });
    console.log(fruiti);
}



