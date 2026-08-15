let btndays=document.getElementById('days');
let btncancle=document.getElementById('cancle');
let c=document.querySelector('.daysc');
let hdarkmood=document.getElementById('darkmood');
let hlight=document.getElementById('light');
btncancle.onclick=function(){

    c.classList.add('hide');
   
    btndays.classList.remove('hide');
}
btndays.onclick=function(){
 
  
    c.classList.remove('hide');
}

hlight.onclick=function(){
   this.classList.add('hide');
   hdarkmood.classList.remove('hide');
    document.body.style.backgroundImage= 'linear-gradient(to bottom,hsla(0, 0%, 100%, 0.425),hsla(0, 0%, 100%, 0.425)),url(35.webp)';
    
 
}


hdarkmood.onclick=function(){
    this.classList.add('hide');
   hlight.classList.remove('hide');
   document.body.style.backgroundImage='linear-gradient(to bottom,rgba(0, 0, 0, 0.836),rgba(0, 0, 0, 0.83)),url(32.jpg)';
   
}
 