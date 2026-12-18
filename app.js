const injuries = {
  achilles: {
    title: "Achilles Tendonitis & Rupture",
    tag: "Left Foot / Push-Off",
    anatomy: "Gastrocnemius, soleus, calcaneal (Achilles) tendon, and calcaneus.",
    mechanism:
      "Being one of the most common injuries in kendo, explosive push-off from the left foot during strikes places high tensile load on a cold or tight Achilles tendon. Regular care of the left leg is needed to avoid injury.",
    prevention:
      "Perform dynamic calf raises, ankle circles, and progressive stretching before practice. Avoid transferring all weight onto the back leg at once.",
    whyItWorks:
      "Warming up increases blood flow and tissue viscoelasticity in the calcaneal tendon, allowing it to stretch and recoil smoothly instead of concentrating strain at the insertion on the calcaneus."
  },
  palm: {
    title: "Palm Callus Bruising & Blisters",
    tag: "Grip",
    anatomy: "Metacarpal heads, palmar aponeurosis, digital nerves, and superficial skin layers.",
    mechanism:
      "Over-gripping the sword handle compresses soft tissue directly against the underlying metacarpal heads during impact. Calluses are mainly inevitable, but overgripping causes damage underneath the skin.",
    prevention:
      "Keep the hands relaxed and focus grip power in the left pinky and ring fingers at the moment of impact.",
    whyItWorks:
      "Distributing force away from the central palm prevents repeated shear and pinpoint compression of the palmar skin and digital nerves against rigid bone."
  },
  heel: {
    title: "Calcaneal Stress Fracture",
    tag: "Right Foot / Stomp",
    anatomy: "Calcaneus, calcaneal fat pad, and plantar fascia.",
    mechanism:
      "Repeated hard stomping onto hardwood floors, especially landing straight onto the heel bone overwhelms the natural cushioning of the fat pad. Improper fumikomi (stomping) can repeatedly cause trauma to the calcaneus.",
    prevention:
      "Use proper technique by landing with the middle of your foot, rather than slamming straight down on the calcaneus. Use a heel pad to provide additional protection to the heel.",
    whyItWorks:
      "A flatter landing spreads peak ground-reaction force across the entire plantar surface and engages the foot's arches instead of focusing shock on one bony landmark."
  },
  forearm: {
    title: "Forearm & Wrist Welts / Contusions",
    tag: "Kote Strike Zone",
    anatomy: "Subcutaneous ulna shaft, radius, wrist carpal bones, and extensor/flexor compartments.",
    mechanism:
      "Off-target wrist strikes miss the thick padding on the protective gloves and land directly on the less protected forearm.",
    prevention:
      "Ensure kote (gloves) fit properly and are padded enough. Many kote made for competitive use have light padding and are not meant to be used during practice.",
    whyItWorks:
      "The posterior border of the ulna sits directly beneath the skin with very little muscle belly cushioning it, so even moderate strikes transmit force straight to the periosteum."
  },
  shoulder: {
    title: "Shoulder & Lateral Elbow Strain",
    tag: "Overhead Swings",
    anatomy: "Supraspinatus, deltoid, latissimus dorsi, and lateral epicondyle.",
    mechanism:
      "Over-relying on the shoulders and arms during high-rep overhead swings causes impingement and repetitive wrist-extensor strain.",
    prevention:
      "Drop the shoulders away from the ears, engage the core and latissimus dorsi, and initiate the cut from the upper back.",
    whyItWorks:
      "Recruiting larger scapular stabilizers and the lats shares mechanical torque across a broader kinetic chain, taking load off the small rotator cuff tendons and lateral epicondyle."
  }
};

const cardEl = document.getElementById("injury-card");
const buttons = document.querySelectorAll(".tab-btn");

function renderInjury(key) {
  const item = injuries[key];
  cardEl.innerHTML = `
    <span class="badge">${item.tag}</span>
    <h2>${item.title}</h2>
    <div class="grid">
      <div class="info-block load">
        <h3>Key Anatomy</h3>
        <p>${item.anatomy}</p>
      </div>
      <div class="info-block load">
        <h3>Mechanism in Kendo</h3>
        <p>${item.mechanism}</p>
      </div>
    </div>
    <div class="grid">
      <div class="info-block fix" style="grid-column: 1 / -1;">
        <h3>How to Prevent It</h3>
        <p>${item.prevention}</p>
      </div>
    </div>
    <button class="why-btn" id="why-toggle" type="button">Show Anatomical "Why"</button>
    <div class="why-panel" id="why-panel" hidden>
      <strong>Why Anatomy Dictates the Fix:</strong> ${item.whyItWorks}
    </div>
  `;

  const whyBtn = document.getElementById("why-toggle");
  const whyPanel = document.getElementById("why-panel");
  whyBtn.addEventListener("click", () => {
    const isHidden = whyPanel.hasAttribute("hidden");
    if (isHidden) {
      whyPanel.removeAttribute("hidden");
      whyBtn.textContent = 'Hide Anatomical "Why"';
    } else {
      whyPanel.setAttribute("hidden", "");
      whyBtn.textContent = 'Show Anatomical "Why"';
    }
  });
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderInjury(btn.dataset.injury);
  });
});

// Load the first injury by default
renderInjury("achilles");
