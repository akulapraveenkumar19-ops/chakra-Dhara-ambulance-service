
document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.querySelector(".menu"), nav=document.querySelector("nav");
 if(menu) menu.addEventListener("click",()=>{nav.classList.toggle("open");nav.style.display=nav.classList.contains("open")?"flex":"none";nav.style.flexDirection="column";nav.style.position="absolute";nav.style.top="70px";nav.style.left="0";nav.style.right="0";nav.style.background="#fff";nav.style.padding="15px"});
 document.querySelectorAll(".year").forEach(x=>x.textContent=new Date().getFullYear());
 const form=document.querySelector("#bookingForm");
 if(form) form.addEventListener("submit",e=>{
   e.preventDefault();
   const name=document.querySelector("#name").value.trim(), phone=document.querySelector("#phone").value.trim(), pickup=document.querySelector("#pickup").value.trim();
   if(!name||!phone||!pickup){alert("Please enter name, phone number and pickup location.");return}
   const body=`Ambulance Request\nName: ${name}\nPhone: ${phone}\nPickup: ${pickup}\nDestination: ${document.querySelector("#destination").value}\nAmbulance: ${document.querySelector("#type").value}\nDetails: ${document.querySelector("#details").value}`;
   window.location.href="mailto:vsgoud33232@gmail.com?subject=Ambulance%20Booking%20Request&body="+encodeURIComponent(body);
 });
});
