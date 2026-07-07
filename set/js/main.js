// content3 숫자 슬롯 카운터
const counter = document.querySelector(".slot-counter");

if (counter) {
    const result = counter.dataset.result;
    const chars = "0123456789";
    let started = false;

    function slotCount() {
        let frame = 0;
        const maxFrame = 45;

        function animate() {
            let output = "";

            for (let i = 0; i < result.length; i++) {
                const finalChar = result[i];

                if (finalChar === "+") {
                    output += "+";
                    continue;
                }

                const stopFrame = 20 + i * 6;

                if (frame < stopFrame) {
                    output += chars[Math.floor(Math.random() * 10)];
                } else {
                    output += finalChar;
                }
            }

            counter.textContent = output;
            frame++;

            if (frame <= maxFrame) {
                requestAnimationFrame(animate);
            } else {
                counter.textContent = result;
            }
        }

        animate();
    }

    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting && !started) {
                started = true;
                slotCount();
                observer.disconnect();
            }
        },
        { threshold: 0.4 }
    );

    observer.observe(counter);
}

// content4 Swiper
const content4Prev = document.querySelector(".content4_prev");
const content4Next = document.querySelector(".content4_next");

if (document.querySelector(".content4Swiper")) {
    const content4Swiper = new Swiper(".content4Swiper", {
        slidesPerView: 1,
        speed: 700,
        allowTouchMove: false,

        navigation: {
            nextEl: ".content4_next",
            prevEl: ".content4_prev",
        },
    });

    function updateContent4Arrows() {
        content4Prev.classList.toggle("is-disabled", content4Swiper.isBeginning);
        content4Next.classList.toggle("is-disabled", content4Swiper.isEnd);
    }

    updateContent4Arrows();
    content4Swiper.on("slideChange", updateContent4Arrows);
}