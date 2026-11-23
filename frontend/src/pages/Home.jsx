import '../css/Home.css';

//inline css
function Home () {
    return (
        <div>
            <h1 style={{color: "red", fontSize: "30px", fontWeight: "bold"}}>Welcome to Urban Cart</h1>
            <img src="images/car1.png" alt="" style={{width: "300px", height: "200px", marginRight: "10px"}} />
            <img src="images/car2.png" alt="" style={{width: "300px", height: "200px", marginRight: "10px"}}/>
            <img src="images/car3.png" alt="" style={{width: "300px", height: "200px", marginRight: "10px"}}/>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus eos fugit tenetur aperiam dicta doloribus voluptates dolorem. Eum soluta, libero nisi architecto saepe consectetur molestias atque ab consequuntur sunt deleniti!
            Eos facilis ab sed! Officiis quaerat incidunt fugiat. Error amet provident minima pariatur voluptates voluptatum dicta! Quos nam laboriosam quasi adipisci facere id impedit natus quam autem laudantium, pariatur neque.
            Vitae libero neque iusto animi saepe voluptatum ea. Officia impedit, ipsum, voluptatum deleniti laborum hic facere quod id dolore expedita, delectus tempora aperiam nostrum vitae culpa optio fugit nulla architecto?</p>

            <button>Shop Now</button>
        </div>
    );
}

export default Home;