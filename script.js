let boxes = document.querySelectorAll(".box");
function randomcolor(){
    let rad1 = Math.floor((Math.random()*256)+1);
    let rad2 = Math.floor((Math.random()*256)+1);
    let rad3 = Math.floor((Math.random()*256)+1);
    return `rgb(${rad1}, ${rad2}, ${rad3})`
}

setInterval(() => {
    boxes.forEach((e)=>{
        e.style.backgroundColor = randomcolor();
    })
}, 100);