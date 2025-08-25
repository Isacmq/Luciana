 // Navegação Mobile
 const hamburger = document.getElementById("hamburger");
 const navMenu = document.getElementById("nav-menu");

 hamburger.addEventListener("click", () => {
     hamburger.classList.toggle("active");
     navMenu.classList.toggle("active");
     
     // Impedir scroll quando o menu estiver aberto
     if (navMenu.classList.contains("active")) {
         document.body.style.overflow = "hidden";
     } else {
         document.body.style.overflow = "auto";
     }
 });

 // Fechar menu ao clicar em um link
 document.querySelectorAll(".nav-link").forEach((n) =>
     n.addEventListener("click", () => {
         hamburger.classList.remove("active");
         navMenu.classList.remove("active");
         document.body.style.overflow = "auto";
     })
 );

 // Navbar com efeito blur no scroll
 const navbar = document.getElementById("navbar");
 
 window.addEventListener("scroll", () => {
     const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

     if (scrollTop > 100) {
         navbar.classList.add("scrolled");
     } else {
         navbar.classList.remove("scrolled");
     }
 });

 // Smooth scroll para links de navegação
 document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
     anchor.addEventListener("click", function (e) {
         e.preventDefault();
         const target = document.querySelector(this.getAttribute("href"));
         if (target) {
             target.scrollIntoView({
                 behavior: "smooth",
                 block: "start",
             });
         }
     });
 });

 // Animação dos números das estatísticas
 function animateNumbers() {
     const stats = document.querySelectorAll(".stat-number");

     stats.forEach((stat) => {
         const target = parseInt(stat.getAttribute("data-target"));
         const increment = target / 100;
         let current = 0;

         const updateNumber = () => {
             if (current < target) {
                 current += increment;
                 stat.textContent = Math.ceil(current);
                 setTimeout(updateNumber, 20);
             } else {
                 stat.textContent = target;
             }
         };

         updateNumber();
     });
 }

 // Intersection Observer para animações
 const observerOptions = {
     threshold: 0.1,
     rootMargin: "0px 0px -50px 0px",
 };

 const observer = new IntersectionObserver((entries) => {
     entries.forEach((entry) => {
         if (entry.isIntersecting) {
             entry.target.style.animation = `fadeIn 0.8s ease-out forwards`;
             
             // Adicionar delay para os cards de serviço
             if (entry.target.classList.contains("service-card")) {
                 const index = Array.from(document.querySelectorAll(".service-card")).indexOf(entry.target);
                 entry.target.style.animationDelay = `${index * 0.1}s`;
             }
             
             // Adicionar delay para os itens da timeline
             if (entry.target.classList.contains("timeline-item")) {
                 const index = Array.from(document.querySelectorAll(".timeline-item")).indexOf(entry.target);
                 entry.target.style.animationDelay = `${index * 0.2}s`;
             }

             // Animar números quando a seção sobre aparecer
             if (entry.target.classList.contains("about")) {
                 animateNumbers();
             }
         }
     });
 }, observerOptions);

 // Observar elementos para animação
 document.querySelectorAll("section, .service-card, .timeline-item").forEach((el) => {
     observer.observe(el);
 });

 // Botão voltar ao topo
 const backToTopButton = document.getElementById("back-to-top");

 window.addEventListener("scroll", () => {
     if (window.pageYOffset > 300) {
         backToTopButton.classList.add("show");
     } else {
         backToTopButton.classList.remove("show");
     }
 });

 backToTopButton.addEventListener("click", () => {
     window.scrollTo({
         top: 0,
         behavior: "smooth",
     });
 });

 // Efeito de hover nos cards de serviço
 document.querySelectorAll(".service-card").forEach((card) => {
     card.addEventListener("mouseenter", () => {
         card.style.transform = "translateY(-10px)";
     });

     card.addEventListener("mouseleave", () => {
         card.style.transform = "translateY(0)";
     });
 });

 // Adicionar efeito de hover aos botões
 document.querySelectorAll(".btn").forEach((btn) => {
     btn.addEventListener("mouseenter", function () {
         this.style.transform = "translateY(-2px)";
     });

     btn.addEventListener("mouseleave", function () {
         this.style.transform = "translateY(0)";
     });
 });
 
 // Fechar menu ao clicar fora dele
 document.addEventListener("click", (e) => {
     if (!e.target.closest(".nav-menu") && !e.target.closest(".hamburger") && navMenu.classList.contains("active")) {
         hamburger.classList.remove("active");
         navMenu.classList.remove("active");
         document.body.style.overflow = "auto";
     }
 });