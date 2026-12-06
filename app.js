document.addEventListener("DOMContentLoaded",()=>{
 const search=document.querySelector("[data-course-search]");
 if(search){search.addEventListener("input",()=>{const q=search.value.toLowerCase();document.querySelectorAll("[data-course-card]").forEach(card=>{card.style.display=card.innerText.toLowerCase().includes(q)?"":"none";});});}
 const locker=document.querySelector("[data-locker]");
 if(locker){
   const status=locker.querySelector("[data-status]");
   locker.querySelectorAll("[data-offer]").forEach(link=>link.addEventListener("click",()=>{
     const offer=link.dataset.offer;
     status.textContent=`Offer ${offer} opened in a new tab. Complete the offer, then return here. Download access remains locked until the offer network confirms completion.`;
   }));
   // Security note: client-side clicks cannot verify CPA offer completion.
   // Unlock only after a trusted server validates the CPA network postback.
 }
});
