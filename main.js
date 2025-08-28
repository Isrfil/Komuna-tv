// Ticker pause on hover (if needed)
document.addEventListener('DOMContentLoaded',()=>{
  const ticker = document.querySelector('.ticker p');
  if(ticker){
    ticker.parentElement.addEventListener('mouseenter',()=>ticker.style.animationPlayState='paused');
    ticker.parentElement.addEventListener('mouseleave',()=>ticker.style.animationPlayState='running');
  }
});