  
      function openLetter() {
        document.getElementById("scrollCue").classList.add("show");
        document.getElementById("letter-section").classList.add("show");
        document.getElementById("closing").classList.add("show");
        setTimeout(() => {
          document
            .getElementById("letter-section")
            .scrollIntoView({ behavior: "smooth", block: "start" });
        }, 350);
      }

      function initDust() {
        const wrap = document.getElementById("dust");
        for (let i = 0; i < 14; i++) {
          const p = document.createElement("div");
          p.className = "mote";
          const s = 2 + Math.random() * 3;
          p.style.width = s + "px";
          p.style.height = s + "px";
          p.style.left = Math.random() * 100 + "%";
          p.style.animationDuration = 14 + Math.random() * 12 + "s";
          p.style.animationDelay = Math.random() * 14 + "s";
          wrap.appendChild(p);
        }
      }
      initDust();