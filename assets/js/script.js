document.addEventListener("DOMContentLoaded", function () {

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const slidesHero = hero.querySelectorAll('.slide-hero');
  const dotsHero = hero.querySelectorAll('.dot-hero');
  const nextBtnHero = hero.querySelector('.next-hero');
  const prevBtnHero = hero.querySelector('.prev-hero');

  let heroIndex = 0;
  let autoHeroSlide;

  function updateHeroSlider() {
    slidesHero.forEach(slide => slide.classList.remove('active'));
    dotsHero.forEach(dot => dot.classList.remove('active'));

    slidesHero[heroIndex].classList.add('active');
    dotsHero[heroIndex].classList.add('active');
  }

  function nextHeroSlide() {
    heroIndex = (heroIndex + 1) % slidesHero.length;
    updateHeroSlider();
  }

  function prevHeroSlide() {
    heroIndex = (heroIndex - 1 + slidesHero.length) % slidesHero.length;
    updateHeroSlider();
  }

  function startAutoSlide() {
    autoHeroSlide = setInterval(nextHeroSlide, 3000);
  }

  function resetHeroAutoSlide() {
    clearInterval(autoHeroSlide);
    startAutoSlide();
  }

  nextBtnHero?.addEventListener('click', () => {
    nextHeroSlide();
    resetHeroAutoSlide();
  });

  prevBtnHero?.addEventListener('click', () => {
    prevHeroSlide();
    resetHeroAutoSlide();
  });

  updateHeroSlider();
  startAutoSlide();

});



const cards = document.querySelectorAll('.info-card');
const medias = document.querySelectorAll('.media');
const defaultMedia = document.querySelector('[data-media="default"]');
const gallery = document.querySelector('[data-media="lingkungan-gallery"]');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const target = card.dataset.target;
    const isActive = card.classList.contains('active');

    // reset
    cards.forEach(c => c.classList.remove('active'));
    medias.forEach(m => m.classList.remove('show'));
    gallery.classList.remove('show');

    // kembali ke default
    if (isActive) {
      defaultMedia.classList.add('show');
      return;
    }

    // aktif
    card.classList.add('active');
    const media = document.querySelector(`[data-media="${target}"]`);
    if (media) media.classList.add('show');

    if (target === 'lingkungan') {
      gallery.classList.add('show');
    }
  });
});

//Desain Rumah??
let totalLuasGlobal = 0;
let currentType = "2.5";
let selected = {};

const DATA = {

  "2.5": {
    floorsLabel: "2 + Rooftop",
    rooftop: [
      {
        image: "assets/images/desain/imgR_1.png",
        luas: 28.6,
        label: "3A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "42%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },

        ]
      },
      {
        image: "assets/images/desain/rooftop-2.png",
        luas: 28.6,
        label: "3B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "36%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgR_1.png",
        luas: 28.6,
        label: "3A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "42%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },

        ]
      },
      {
        image: "assets/images/desain/rooftop-2.png",
        luas: 28.6,
        rooftop: "3B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "36%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },
        ]
      }
    ],
  
    lantai2: [
      {
        image: "assets/images/desain/imgL2_s1.png",
        luas: 36.8,
        label: "2A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"58%", y:"48%" },
              tablet:  { x:"58%", y:"48%" },
              mobile:  { x:"68%", y:"48%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"34%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s2.png",
        luas: 36.8,
        label: "2B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"64%", y:"50%" },
              tablet:  { x:"64%", y:"50%" },
              mobile:  { x:"68%", y:"50%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Family Room",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s3.png",
        luas: 36.8,
        label: "2C",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Family Room",
        
            position: {
              desktop: { x:"64%", y:"50%" },
              tablet:  { x:"64%", y:"50%" },
              mobile:  { x:"68%", y:"50%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s4.png",
        luas: 36.8,
        label: "2D",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Kanvas",
        
            position: {
              desktop: { x:"60%", y:"60%" },
              tablet:  { x:"60%", y:"64%" },
              mobile:  { x:"68%", y:"64%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s5.png",
        luas: 36.8,
        label: "2E",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Kitchen",
        
            position: {
              desktop: { x:"68%", y:"44%" },
              tablet:  { x:"70%", y:"44%" },
              mobile:  { x:"76%", y:"44%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      }
    ],

    lantai1: [
      {
        image: "assets/images/desain/imgL1_s1.png",
        luas: 28.5,
        label: "1A1",
        markers: [
          {
            title: "Kitchen",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "30%" }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "38%" },
              tablet:  { x: "88%", y: "42%" },
              mobile:  { x: "48%", y: "45%", direction:"left" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          { x:"82%", y:"34%", title:"Toilet", direction:"left" },
          { x:"66%", y:"74%", title:"Bedroom" }
        ]
      },
      {
        image: "assets/images/desain/imgL1_s2.png",
        luas: 28.5,
        label: "1A2",
        markers: [
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
          { x:"66%", y:"74%", title:"Bedroom" }
        ]
      },
      {
        image: "assets/images/desain/imgL1_s3.png",
        luas: 28.5,
        label: "1B",
        markers: [
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
          { x:"66%", y:"74%", title:"Kitchen" }
        ]
      },
      {
        image: "assets/images/desain/imgL1_s4.png",
        luas: 23,
        label: "1C1",
        markers: [
          {
            title: "Kitchen",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL1_s5.png",
        luas: 23,
        label: "1C2",
        markers: [
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
        ]
      }
    ],
  },

  "3.5": {
    floorsLabel: "3 + Rooftop",
    rooftop: [
      {
        image: "assets/images/desain/imgR_1.png",
        luas: 28.6,
        label: "3A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "42%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },

        ]
      },
      {
        image: "assets/images/desain/rooftop-2.png",
        luas: 28.6,
        label: "3B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "36%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgR_1.png",
        luas: 28.6,
        label: "3A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "42%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },

        ]
      },
      {
        image: "assets/images/desain/rooftop-2.png",
        luas: 28.6,
        label: "3B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x: "58%", y: "48%" },
              tablet:  { x: "58%", y: "48%" },
              mobile:  { x: "68%", y: "48%" }
            }
          },
          {
            title: "Rooftop",
        
            position: {
              desktop: { x: "42%", y: "70%", direction:"left" },
              tablet:  { x: "36%", y: "70%", direction:"left" },
              mobile:  { x: "35%", y: "70%", direction:"left" }
            }
          },
        ]
      }
    ],

    lantai3: [
      {
        image: "assets/images/desain/imgL2_s1.png",
        luas: 36.8,
        label: "2A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"58%", y:"48%" },
              tablet:  { x:"58%", y:"48%" },
              mobile:  { x:"68%", y:"48%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"34%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s2.png",
        luas: 36.8,
        label: "2B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"64%", y:"50%" },
              tablet:  { x:"64%", y:"50%" },
              mobile:  { x:"68%", y:"50%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Family Room",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s3.png",
        luas: 36.8,
        label: "2C",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Family Room",
        
            position: {
              desktop: { x:"64%", y:"50%" },
              tablet:  { x:"64%", y:"50%" },
              mobile:  { x:"68%", y:"50%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s4.png",
        luas: 36.8,
        label: "2D",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Kanvas",
        
            position: {
              desktop: { x:"60%", y:"60%" },
              tablet:  { x:"60%", y:"64%" },
              mobile:  { x:"68%", y:"64%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s5.png",
        luas: 36.8,
        label: "2E",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Kitchen",
        
            position: {
              desktop: { x:"68%", y:"44%" },
              tablet:  { x:"70%", y:"44%" },
              mobile:  { x:"76%", y:"44%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      }
    ],

    lantai2: [
      {
        image: "assets/images/desain/imgL2_s1.png",
        luas: 36.8,
        label: "2A",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"58%", y:"48%" },
              tablet:  { x:"58%", y:"48%" },
              mobile:  { x:"68%", y:"48%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"34%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s2.png",
        luas: 36.8,
        label: "2B",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"64%", y:"50%" },
              tablet:  { x:"64%", y:"50%" },
              mobile:  { x:"68%", y:"50%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Family Room",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s3.png",
        luas: 36.8,
        label: "2C",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Family Room",
        
            position: {
              desktop: { x:"64%", y:"50%" },
              tablet:  { x:"64%", y:"50%" },
              mobile:  { x:"68%", y:"50%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s4.png",
        luas: 36.8,
        label: "2D",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Kanvas",
        
            position: {
              desktop: { x:"60%", y:"60%" },
              tablet:  { x:"60%", y:"64%" },
              mobile:  { x:"68%", y:"64%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL2_s5.png",
        luas: 36.8,
        label: "2E",
        markers: [
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "27%" }
            }
          },
          {
            title: "Kitchen",
        
            position: {
              desktop: { x:"68%", y:"44%" },
              tablet:  { x:"70%", y:"44%" },
              mobile:  { x:"76%", y:"44%" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x:"18%", y:"60%" },
              tablet:  { x:"18%", y:"60%" },
              mobile:  { x:"25%", y:"60%" }
            }
          },
          {
            title: "Bedroom",
        
            position: {
              desktop: { x:"34%", y:"70%",  direction:"left" },
              tablet:  { x:"34%", y:"70%",  direction:"left" },
              mobile:  { x:"28%", y:"70%",  direction:"left" }
            }
          },
        ]
      }
    ],
    lantai1: [
      {
        image: "assets/images/desain/imgL1_s1.png",
        luas: 28.5,
        label: "1A1",
        markers: [
          {
            title: "Kitchen",
        
            position: {
              desktop: { x: "60%", y: "35%" },
              tablet:  { x: "60%", y: "35%" },
              mobile:  { x: "64%", y: "30%" }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "38%" },
              tablet:  { x: "88%", y: "42%" },
              mobile:  { x: "48%", y: "45%", direction:"left" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          { x:"82%", y:"34%", title:"Toilet", direction:"left" },
          { x:"66%", y:"74%", title:"Bedroom" }
        ]
      },
      {
        image: "assets/images/desain/imgL1_s2.png",
        luas: 28.5,
        label: "1A2",
        markers: [
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
          { x:"66%", y:"74%", title:"Bedroom" }
        ]
      },
      {
        image: "assets/images/desain/imgL1_s3.png",
        luas: 28.5,
        label: "1B",
        markers: [
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
          { x:"66%", y:"74%", title:"Kitchen" }
        ]
      },
      {
        image: "assets/images/desain/imgL1_s4.png",
        luas: 23,
        label: "1C1",
        markers: [
          {
            title: "Kitchen",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
        ]
      },
      {
        image: "assets/images/desain/imgL1_s5.png",
        luas: 23,
        label: "1C2",
        markers: [
          {
            title: "Living Room",
        
            position: {
              desktop: { x: "40%", y: "40%", direction:"left"  },
              tablet:  { x: "40%", y: "40%", direction:"left"  },
              mobile:  { x: "28%", y: "37%", direction:"left"  }
            }
          },
          {
            title: "Laundry Room",
        
            position: {
              desktop: { x: "84%", y: "30%" },
              tablet:  { x: "88%", y: "32%" },
              mobile:  { x: "92%", y: "35%" }
            }
          },
          {
            title: "Carport",
        
            position: {
              desktop: { x: "20%", y: "66%", direction:"left" },
              tablet:  { x: "20%", y: "66%", direction:"left" },
              mobile:  { x: "16%", y: "66%", direction:"left" }
            }
          },
          {
            title: "Toilet",
        
            position: {
              desktop: { x: "86%", y: "50%", direction:"left" },
              tablet:  { x: "86%", y: "50%", direction:"left" },
              mobile:  { x: "82%", y: "45%", direction:"left" }
            }
          },
        ]
      }
    ],
  },
  

};

function pilihDesain(section, index) {
  selected[section] = index;
  console.log("Selected:", selected);
}


/* GENERATE SLIDES */
function createSlides(folder,total,baseLuas){
  return Array.from({length:total}).map((_,i)=>({
    image: `assets/images/desain/${folder}-${i+1}.png`,
    luas: baseLuas + i,
    markers:[]
  }));
}


/* BUILD UI */
function buildUI() {

  const container = document.getElementById("visualContainer");
  container.innerHTML = "";
  selected = {};

  const config = DATA[currentType];
  if (!config) return;

  Object.keys(config).forEach(key => {

    if (key === "floorsLabel") return;

    selected[key] = 0; // default slide dianggap terpilih

    const block = document.createElement("div");
    block.className = "floor-block";

    const slider = createSlider(config[key], key);
    block.appendChild(slider);

    container.appendChild(block);
  });

  updateConfig();
}


const visualContainer = document.getElementById("visualContainer");

let currentIndex = 0;
let slides = [];
let totalSlides = 0;
let track;

/*BUILD SLIDER*/
function createSlider(slidesData, floorKey){

  const slider = document.createElement("div");
  slider.className = "slider";

  const track = document.createElement("div");
  track.className = "track";
  slider.appendChild(track);

/*CREATE SLIDES*/
  slidesData.forEach((data)=>{

    const slide = document.createElement("div");
    slide.className = "desain-slide";

    const img = document.createElement("img");
    img.src = data.image;
    img.draggable = false;
    img.loading = "eager";

    slide.appendChild(img);

    /*MARKERS*/
    if(data.markers && data.markers.length){

      data.markers.forEach(marker=>{

        const m = document.createElement("div");
        m.className = "marker";

        const pos = getMarkerPosition(marker);
        const direction = getMarkerDirection(marker);

        m.style.left = pos.left;
        m.style.top = pos.top;

        m.innerHTML = `
          <div class="desain-info-wrapper ${direction}">
            <div class="desain-info-icon"></div>
            <div class="desain-info-content">
              <div class="desain-info-title">${marker.title || ""}</div>
            </div>
          </div>
        `;

        const icon = m.querySelector(".desain-info-icon");

        icon.addEventListener("click",(e)=>{
          e.stopPropagation();

          const isActive = m.classList.contains("active");

          slide.querySelectorAll(".marker")
            .forEach(el=>el.classList.remove("active"));

          if(!isActive){
            m.classList.add("active");
          }
        });

        slide.appendChild(m);
      });
    }

    track.appendChild(slide);
  });

  const cards = track.children;
  const total = cards.length;
  let index = 0;
  selected[floorKey] = 0;

  /*ARROWS*/
  const prevBtn = document.createElement("button");
  prevBtn.className = "arrow prev";
  prevBtn.innerHTML = "‹";

  const nextBtn = document.createElement("button");
  nextBtn.className = "arrow next";
  nextBtn.innerHTML = "›";

  slider.appendChild(prevBtn);
  slider.appendChild(nextBtn);

  /*UPDATE POSITION*/
  function update(){

    for(let i=0;i<total;i++){
      cards[i].classList.remove("active","prev","next","behind");
    }
  
    const prevIndex = (index - 1 + total) % total;
    const nextIndex = (index + 1) % total;
  
    cards[index].classList.add("active");
    cards[prevIndex].classList.add("prev");
    cards[nextIndex].classList.add("next");
  
    for(let i=0;i<total;i++){
      if(i !== index && i !== prevIndex && i !== nextIndex){
        cards[i].classList.add("behind");
      }
    }
  
    selected[floorKey] = index;
    updateConfig();
  }

  prevBtn.onclick = ()=>{
    index = (index - 1 + total) % total;
    update();
  };

  nextBtn.onclick = ()=>{
    index = (index + 1) % total;
    update();
  };

  update();
  return slider;
}

/*RESPONSIVE MARKER HELPER*/

function getMarkerPosition(marker){

  const width = window.innerWidth;

  if (!marker.position) {
    return {
      left: marker.x,
      top: marker.y
    };
  }

  if (width <= 425) {
    return {
      left: marker.position.mobile?.x 
        || marker.position.tablet?.x 
        || marker.position.desktop?.x,
      top: marker.position.mobile?.y 
        || marker.position.tablet?.y 
        || marker.position.desktop?.y
    };
  }

  if (width <= 768) {
    return {
      left: marker.position.tablet?.x 
        || marker.position.desktop?.x,
      top: marker.position.tablet?.y 
        || marker.position.desktop?.y
    };
  }

  return {
    left: marker.position.desktop?.x,
    top: marker.position.desktop?.y
  };
}



function getMarkerDirection(marker){

  const width = document.querySelector(".slider-wrapper").clientWidth;

  if (marker.position){

    if (width <= 425){
      return marker.position.mobile?.direction === "left"
        ? "reverse"
        : "";
    }

    if (width <= 768){
      return marker.position.tablet?.direction === "left"
        ? "reverse"
        : "";
    }

    return marker.position.desktop?.direction === "left"
      ? "reverse"
      : "";
  }

  return marker.direction === "left"
    ? "reverse"
    : "";
}




/* UPDATE TOTAL LUAS */
function updateConfig() {

  const config = DATA[currentType];
  let total = 0;

  Object.keys(config).forEach(key => {

    if (key === "floorsLabel") return;

    if (selected[key] !== undefined && config[key][selected[key]]) {
      total += config[key][selected[key]].luas || 0;
    }

  });

  totalLuasGlobal = total;

  document.getElementById("jumlahLantai").textContent = config.floorsLabel;
  document.getElementById("luasBangunan").textContent = total + " m²";
}


/* TAB SWITCH */
document.querySelectorAll(".tab").forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll(".tab")
      .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");
    currentType=btn.dataset.type;
    buildUI();
  };
});


buildUI()





/*SpreedSheet*/
document.addEventListener("DOMContentLoaded", () => {

  buildUI();

  const scriptURL = "https://script.google.com/macros/s/AKfycbyuRTsNL3wwLLuUN4Qa2GMdF4sUplxdvqh0CMSOi87mx2_jgMK6Mmu4skwVwr4Mg88KFA/exec";
  const form = document.getElementById("myForm");
  const responseMessage = document.getElementById("responseMessage");

  form.addEventListener("submit", function (e) {

    e.preventDefault();

    const config = DATA[currentType];

    let result = {
      rooftop: "-",
      lantai3: "-",
      lantai2: "-",
      lantai1: "-"
    };

    let total = 0;

    Object.keys(config).forEach(section => {

      if (section === "floorsLabel") return;

      const index = selected[section] ?? 0;
      const item = config[section][index];

      if (!item) return;

      total += item.luas || 0;

      if (section === "rooftop") result.rooftop = item.label || "-";
      if (section === "lantai3") result.lantai3 = item.label || "-";
      if (section === "lantai2") result.lantai2 = item.label || "-";
      if (section === "lantai1") result.lantai1 = item.label || "-";
    });

    const formData = new FormData(form);

    const payload = {
      nama: formData.get("nama") || "-",
      email: formData.get("email") || "-",
      telepon: formData.get("telepon") || "-",
      tanggal: new Date().toLocaleString("id-ID"),
      tipe: currentType === "2.5"
        ? "2 Lantai + Rooftop"
        : "3 Lantai + Rooftop",
      rooftop: result.rooftop,
      lantai3: result.lantai3,
      lantai2: result.lantai2,
      lantai1: result.lantai1,
      totalLuas: total
    };

    console.log(payload);

    fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      }
    })
    .then(res => res.json())
    .then(data => {

      responseMessage.innerHTML = "✅ Data berhasil dikirim!";
      form.reset();

    })
    .catch(err => {

      responseMessage.innerHTML = "❌ Gagal mengirim data.";
      console.error(err);

    });

  });

});

/*WA*/
document.getElementById("cta").addEventListener("click", function () {

  const config = DATA[currentType];

  let result = {
    rooftop: "-",
    lantai3: "-",
    lantai2: "-",
    lantai1: "-"
  };

  let total = 0;

  Object.keys(config).forEach(section => {

    if (section === "floorsLabel") return;

    const index = selected[section] ?? 0;
    const item = config[section][index];

    if (!item) return;

    total += item.luas || 0;

    if (section === "rooftop") result.rooftop = item.label || "-";
    if (section === "lantai3") result.lantai3 = item.label || "-";
    if (section === "lantai2") result.lantai2 = item.label || "-";
    if (section === "lantai1") result.lantai1 = item.label || "-";
  });

  const tipe = currentType === "2.5"
    ? "2 Lantai + Rooftop"
    : "3 Lantai + Rooftop";

  const message = `
Halo, saya tertarik dengan konfigurasi berikut:

Tipe: ${tipe},
Rooftop: ${result.rooftop},
Lantai 3: ${result.lantai3},
Lantai 2: ${result.lantai2},
Lantai 1: ${result.lantai1},
Total Luas: ${total} m².

Mohon info lebih lanjut.
  `;

  const phoneNumber = "6288212624079";

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

});

document.querySelectorAll(".btn-wa").forEach(button => {
  button.addEventListener("click", function() {

    const phoneNumber = "6288212624079";
    const message = "Halo, saya ingin bertanya tentang rumasa";

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

  });
});