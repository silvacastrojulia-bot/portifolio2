let contasorte = 0;
let contaazar = 0;

function sorte(){
    let min = 1;
    let max = 100;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

    let mostrar = document.getElementById('resultado');

    if(num > 50){
        contasorte++;

        mostrar.innerHTML = `<p>SORTE: ${contasorte} <p>AZAR: ${contaazar}<p></p><img src="https://play-lh.googleusercontent.com/CmPIAmr2jtj6jc0FlllNUHXSvuozU5_KoeT0QyIV4gl-39wpf54AHn-v60RaaYgBvLmj_nKq7yFwXloNJyQM0A=w240-h480-rw">`;
    }else{
        contaazar++;

        mostrar.innerHTML = `<p>AZAR: ${contaazar} <p>SORTE: ${contasorte}<p></p><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxI0nC1gB0HxujC_9BB8brjoLnzcXihYMpSHSXlKeILwZI9QGqhYwJKiko&s=10">`;
    }
}