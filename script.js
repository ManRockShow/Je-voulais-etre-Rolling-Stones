 /*CHARGEMENT DU SITE*/
const loadingDiv = document.querySelector(".loading");
let count = 0;
let loaded = false;
const interval = setInterval(() => {
  if (count < 101) {    
    loadCount.textContent = count++;
    progress.style.width = count++ + "%";
  } else if (loaded) {
    loadingDiv.style.opacity = 0
    clearInterval(interval);
    setTimeout(() => {
      loadingDiv.style.display = "none";
    }, 0.5);
  }
}, 10);
window.addEventListener('load' , () => {
  console.log("Chargé !!");
  loaded = true;
  clearInterval(interval);
  loadCount.textContent = count++;
    progress.style.width = count++ + "%";
    loadingDiv.style.opacity = 0
    setTimeout(() => {
      loadingDiv.style.display = "none";
    }, 0.5);
});   
/*SCRIPT DE DESACTIVATION TEMPORAIRE DU BOUTON PAGE SUIVANTE*/
           const button = document.getElementById("Button");           
           function name() {
              return new Promise(res => {
                    setTimeout(() => {
                              res();
                                }, 2200);
                              });
                            }                            
           button.addEventListener('click', async () => {
              button.disabled = true;
                await name();
                  button.disabled = false;
                  });
/*SCRIPT DE COMMANDE DU BOUTON PAGE SUIVANTE*/       
            function vidplay() {    
                var video = document.getElementById("tag");
                var button = document.getElementById("play");                
                 if (video.paused) {
                              video.play();} 
                 else {
                              video.play();
                 }
                }    
    var video = document.getElementById('tag');
    video.addEventListener("timeupdate", tick);       
    var video = document.getElementById('tag');
    video.addEventListener("timeupdate", tock);       
    var video = document.getElementById('tag');
    video.addEventListener("timeupdate", tack);
                  function tick(e) {   
                var t = this.currentTime;
                 if (t >= 1.7) {
                    this.pause();
                    video.removeEventListener("timeupdate", tick);                             
            }
        }
            function tock(e) {
                var t = this.currentTime;
                 if (t >= 3.9) {
                    this.pause();
                    video.removeEventListener("timeupdate", tock);            
            }
        }
            function tack(e) {
                var t = this.currentTime;                
                 if (t >= 5.472) {
                    this.pause();                    
                    video.removeEventListener("timeupdate", tack);       
                     video.remove();
                     button.remove();                    
                     document.getElementById("liens").style.visibility = "visible";      
    }
    setTimeout("tack()", 0);                                         
                   }                                                           