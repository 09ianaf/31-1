const config=window.SURPRISE_CONFIG||{};
const target=new Date("2027-01-01T00:00:00+01:00").getTime();
const previewMode=window.location.hash.toLowerCase().includes("preview");
const $=id=>document.getElementById(id);
const screens=[...document.querySelectorAll(".screen")];
function showScreen(id){screens.forEach(screen=>screen.classList.toggle("active",screen.id===id));window.scrollTo({top:0,behavior:"smooth"});}
if(new URLSearchParams(window.location.search).get("screen")==="home"||window.location.hash==="#home-screen"){showScreen("home-screen");}
function pad(n){return String(n).padStart(2,"0");}
function updateCountdown(){
  const remaining=target-Date.now();
  if(previewMode){
    $("countdown-note").textContent="Vista previa activada: puedes probar la sorpresa completa.";
    $("open-button").classList.remove("hidden");
    return;
  }
  if(remaining<=0){
    ["days","hours","minutes","seconds"].forEach(id=>$(id).textContent="00");
    $("countdown-note").textContent="Ya ha llegado el momento.";
    $("open-button").classList.remove("hidden");
    return;
  }
  const seconds=Math.floor(remaining/1000);
  $("days").textContent=pad(Math.floor(seconds/86400));
  $("hours").textContent=pad(Math.floor(seconds%86400/3600));
  $("minutes").textContent=pad(Math.floor(seconds%3600/60));
  $("seconds").textContent=pad(seconds%60);
}
updateCountdown();
setInterval(updateCountdown,1000);
$("open-button").addEventListener("click",()=>{
  showScreen("cinematic-screen");
  $("cinema-line-one").classList.add("show");
  setTimeout(()=>$("cinema-line-two").classList.add("show"),1900);
  setTimeout(()=>$("continue-button").classList.remove("hidden"),3700);
});

document.querySelectorAll(".menu-card").forEach(button=>button.addEventListener("click",()=>showScreen(button.dataset.page)));
document.querySelectorAll(".back-button").forEach(button=>button.addEventListener("click",()=>showScreen("home-screen")));
function setLink(anchor,url,hint){
  if(url&&(url.startsWith("https://")||url.startsWith("http://"))){
    anchor.href=url;anchor.classList.remove("hidden");if(hint)hint.classList.add("hidden");
  }else{
    anchor.removeAttribute("href");anchor.classList.add("hidden");if(hint)hint.classList.remove("hidden");
  }
}
setLink($("website-link"),config.websiteUrl,$("website-hint"));
const gifts=Array.isArray(config.christmasGifts)?config.christmasGifts:[];
const giftList=$("christmas-items");
gifts.forEach((gift,index)=>{
  const validUrl=typeof gift.url==="string"&&(gift.url.startsWith("https://")||gift.url.startsWith("http://"));
  const item=document.createElement(validUrl?"a":"article");
  item.className="gift-item"+(validUrl?"":" is-pending");
  if(validUrl){item.href=gift.url;item.target="_blank";item.rel="noopener noreferrer";item.setAttribute("aria-label","Abrir "+(gift.title||"sorpresa"));}
  const top=document.createElement("div");top.className="gift-topline";
  const number=document.createElement("span");number.className="gift-number";number.textContent=String(index+1).padStart(2,"0")+" / "+String(gifts.length).padStart(2,"0");
  const symbol=document.createElement("span");symbol.className="gift-symbol";symbol.textContent=validUrl?"✧":"· · ·";
  top.append(number,symbol);
  const body=document.createElement("div");
  const title=document.createElement("strong");title.textContent=gift.title||"Una sorpresa";
  const description=document.createElement("span");description.className="gift-description";description.textContent=gift.description||"Un detalle preparado para ti.";
  body.append(title,description);
  const bottom=document.createElement("div");bottom.className="gift-bottom";
  const action=document.createElement("span");action.className="gift-action";action.textContent=validUrl?"DESCUBRIR SORPRESA":"PRÓXIMAMENTE";
  bottom.append(action);
  if(validUrl){const arrow=document.createElement("span");arrow.className="gift-arrow";arrow.textContent="↗";bottom.append(arrow);}
  item.append(top,body,bottom);giftList.append(item);
});
$("christmas-hint").classList.toggle("hidden",gifts.length>0);
if(config.canvaUrl&&(config.canvaUrl.startsWith("https://")||config.canvaUrl.startsWith("http://"))){
  const qrUrl="https://api.qrserver.com/v1/create-qr-code/?size=420x420&margin=12&data="+encodeURIComponent(config.canvaUrl);
  $("qr-image").src=qrUrl;$("qr-image").classList.remove("hidden");
  $("qr-placeholder").classList.add("hidden");$("qr-hint").classList.add("hidden");
  $("canva-link").href=config.canvaUrl;$("canva-link").classList.remove("hidden");
}
// Respaldo de navegación: garantiza que "Continuar" abra el menú principal.
document.addEventListener("click",event=>{
  const button=event.target.closest("#continue-button");
  if(button){event.preventDefault();showScreen("home-screen");}
});
