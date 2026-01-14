
document.addEventListener("DOMContentLoaded", () => {
    alert("PortCity Tanıtım Sitesine Hoş Geldiniz");

  
    const navLinks = document.querySelectorAll(".nav-menu a");
    navLinks.forEach(link => {
        link.addEventListener("mouseover", () => {
            link.style.color = "#8bec65"; 
        });
        link.addEventListener("mouseout", () => {
            link.style.color = "white"; 
        });

        
        link.addEventListener("click", function() {
            navLinks.forEach(l => l.classList.remove("active-page"));
            this.classList.add("active-page");
        });
    });

    
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
        });
    }

    
    const activities = ["Tekne Turu", "Dalış Deneyimi", "Marina Restoranları", "Gün Batımı Yürüyüşü"];
    const activityArea = document.getElementById("dynamic-activities");
    
    if (activityArea) {
        const ul = document.createElement("ul");
        activities.forEach(act => {
            const li = document.createElement("li");
            li.textContent = act;
            li.style.padding = "10px";
            li.style.cursor = "pointer";
            
           
            li.addEventListener("mouseover", () => {
                li.innerHTML = `${act} <br> <small style='color:blue'>→ PortCity koylarını keşfedin</small>`;
            });
            li.addEventListener("mouseout", () => {
                li.textContent = act;
            });
            
            ul.appendChild(li);
        });
        activityArea.appendChild(ul);
    }

    
    let count = 0;
    const likeBtn = document.getElementById("like-btn");
    const likeDisplay = document.getElementById("like-count");
    if (likeBtn) {
        likeBtn.addEventListener("click", () => {
            count++;
            likeDisplay.textContent = count;
        });
    }

   
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault(); 
            const name = document.getElementById("name").value;
            if (name === "") {
                alert("Lütfen adınızı giriniz!");
            } else {
                alert("Mesajınız başarıyla gönderildi!");
                contactForm.reset();
            }
        });
    }

    
    const mainImg = document.getElementById("main-image");
    if (mainImg) {
        mainImg.addEventListener("click", () => {
            mainImg.classList.toggle("img-zoom");
        });
    }
});


const themeBtn = document.getElementById("theme-toggle");
let themeIndex = 0; 

if (themeBtn) {
    
    themeBtn.textContent = "Tema Değiştir!"; 

    themeBtn.addEventListener("click", () => {
        themeIndex++;

        if (themeIndex === 1) {
           
            document.body.classList.add("dark-theme");
            document.body.classList.remove("red-theme");
            
            themeBtn.textContent = "🔴 Kırmızı Temaya Geç"; 
        } 
        else if (themeIndex === 2) {
           
            document.body.classList.add("red-theme");
            document.body.classList.remove("dark-theme");
           
            themeBtn.textContent = "🌙 Siyah Temaya Geç";
        } 
        else {
           
            document.body.classList.remove("dark-theme", "red-theme");
            themeIndex = 0; 
            
            themeBtn.textContent = "☀️ Aydınlık Temaya Geç";
        }
    });
}