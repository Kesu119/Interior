
gsap.registerPlugin(ScrollTrigger);
const swiper = new Swiper(".my-swiper", {
      spaceBetween: 50,
      loop: true,
      centeredSlides: true,
      grabCursor: true,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        992: {
          slidesPerView: 3,
        }
      }
    });

    // gsap Animation

    gsap.from(".section",{
         y:30,
        duration:2,
        delay:1, 
    })

    gsap.from("#t1",{
      y:100,
      duration:2,
      opacity:0
    })

   gsap.from("#sec-2-img", {
   transform:"translateX(-10%)",
   opacity:0,
   duration:1,  
    scrollTrigger: {
      trigger: "#sec-2-img",
      start: "top 80%",
    }
  })

   gsap.from("#sec-2-div",{
    transform:"translateX(10%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
      trigger:"#sec-2-div",
      start:"top 80%",
      end:"top -40%",
      
    }
   })


  //  s3
   gsap.from("#sec-3-div1",{
    transform:"translateX(-20%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-3-div1",
        start:"top 30%",
        end:"top -20%",
    }
   })

    gsap.from("#sec-3-div2",{
    transform:"translateY(30%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-3-div2",
        start:"top 30%",
        end:"top -20%",
    }
   })

    gsap.from("#sec-3-div3",{
    transform:"translateX(20%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-3-div3",
        start:"top 30%",
        end:"top -20%",
    }
   })

  //  s4
  gsap.from("#sec-4-div1",{
    transform:"translateX(-10%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-4-div1",
        start:"top 50%",
        end:"top -20%",
    }
   })

   gsap.from("#sec-4-div2",{
    transform:"translateX(10%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-4-div2",
        start:"top 50%",
        end:"top -20%",
    }
   })

   gsap.from("#sec-4-div3",{
    transform:"translateX(-10%)",
    opacity:0,
    duration:2,
    scrollTrigger:{
        trigger:"#sec-4-div3",
        start:"top 50%",
        end:"top -20%",
    }
   })

   gsap.from("#sec-4-div4",{
    transform:"translateX(10%)",
    opacity:0,
    duration:2,
    scrollTrigger:{
        trigger:"#sec-4-div4",
        start:"top 50%",
        end:"top -20%",
    }
   })

   
// s5
   gsap.from("#sec-5-div1",{
    transform:"translateY(70%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-5-div1",
        start:"top 80%",
        end:"top -30%",
    }
   })

   gsap.from("#sec-5-div2",{
    transform:"translateY(70%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-5-div2",
        start:"top 70%",
        end:"top -30%",
    }
   })

   gsap.from("#sec-5-div3",{
    transform:"translateY(70%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-5-div3",
        start:"top 60%",
        end:"top -20%",
    }
   })

   gsap.from("#sec-5-div4",{
    transform:"translateY(70%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-5-div4",
        start:"top 50%",
        end:"top -20%",
    }
   })

   gsap.from("#sec-5-div5",{
    transform:"translateY(70%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-5-div5",
        start:"top 50%",
        end:"top -10%",
    }
   })

   gsap.from("#sec-5-div6",{
    transform:"translateY(70%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-5-div6",
        start:"top 50%",
        end:"top -10%",
    }
   })

  //  s6
   gsap.from("#sec-6-div1",{
    transform:"translateY(90%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-6-div1",
        start:"top 90%",
        end:"top -10%",
    }
   })

   gsap.from("#sec-6-div2",{
    transform:"translateY(90%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-6-div2",
        start:"top 80%",
        end:"top -10%",
    }
   })

   gsap.from("#sec-6-div3",{
    transform:"translateY(90%)",
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:"#sec-6-dib3",
        start:"top 50%",
        end:"top -20%",
    }
   })

  //  s8
   gsap.from("#sec-8-div1",{
    transform:"translateY(20%)",
    opacity:0,
    duration:2,
    scrollTrigger:{
        trigger:"#sec-4-div1",
        start:"top 80%",
        end:"top -30%",
    }
   })

  //  html 2 File
    gsap.from("#f2-1",{
      x:70,
      duration:1,
      opacity:0
    })

     gsap.from("#f2-2",{
      y:100,
      duration:1,
      opacity:0
    })

     gsap.from("#f2-3",{
      x:-70,
      duration:1,
      opacity:0
    })


// html4 file

 gsap.from("#t1-2",{
      y:100,
      duration:7,
      opacity:0
    })

    gsap.from("#t1-3",{
      y:100,
      duration:9,
      opacity:0
    })

  
//link attech script

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let currentSectionId = [...sections]
    .reverse()
    .find(section => window.scrollY + 80 >= section.offsetTop)
    ?.id;

  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
  });
});


   

  
