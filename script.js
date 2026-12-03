const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks"),themeBtn=document.getElementById("themeBtn");
menuBtn.addEventListener("click",()=>navLinks.classList.toggle("active"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("active")));
themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    themeBtn.textContent=document.body.classList.contains("dark")?"☀":"☾";
});
