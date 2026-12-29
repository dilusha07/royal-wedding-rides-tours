/* Royal Wedding Rides & Tours — tours.js : sample itinerary modal */
(function () {
  "use strict";
  var TOURS = {
    "galle-south-coast": {
      title: "Galle Fort & South Coast", duration: "1 Day",
      img: "images/tours/galle-south-coast.jpg",
      desc: "A gentle introduction to Sri Lanka's southern shores — colonial fort walls, lighthouse views and golden beaches.",
      itinerary: ["Morning pick-up and scenic drive along the south coast", "Guided walk through Galle Fort — lighthouse, Dutch Hospital and cobbled lanes", "Visit to stilt fishermen at Koggala (photo stop)", "Relaxed afternoon at a beach of your choice", "Sunset views before return transfer"]
    },
    "hill-country": {
      title: "Hill Country Escape", duration: "3 Days",
      img: "images/tours/hill-country.jpg",
      desc: "Mist-covered tea hills, waterfalls and the world-famous Ella train journey through emerald highlands.",
      itinerary: ["Day 1: Travel to Nuwara Eliya — tea factory visit and lake stroll", "Day 2: Scenic train journey to Ella — Nine Arch Bridge and Little Adam's Peak", "Day 3: Waterfalls and viewpoint stops, return journey with scenic breaks"]
    },
    "cultural-triangle": {
      title: "Cultural Triangle Discovery", duration: "5 Days",
      img: "images/tours/cultural-triangle.jpg",
      desc: "Ancient kingdoms, sacred temples and the iconic Sigiriya rock fortress in the heart of Sri Lanka.",
      itinerary: ["Day 1: Arrival and transfer to Sigiriya", "Day 2: Climb Sigiriya Rock Fortress and explore the water gardens", "Day 3: Dambulla Cave Temple and village experience", "Day 4: Polonnaruwa ancient city — ruins, lakes and museums", "Day 5: Departure transfer with optional stop en route"]
    },
    "wildlife-southern": {
      title: "Wildlife & Southern Coast", duration: "7 Days",
      img: "images/tours/wildlife-southern.jpg",
      desc: "Leopards, elephants and lagoon life combined with relaxed days on the southern beaches.",
      itinerary: ["Days 1–2: Yala National Park — guided game drives at dawn and dusk", "Day 3: Transfer to the south coast via Bundala wetlands", "Days 4–5: Mirissa / Weligama — whale watching (seasonal), surfing and beach time", "Day 6: Galle Fort and stilt fishermen", "Day 7: Departure transfer"]
    },
    "honeymoon": {
      title: "Romantic Sri Lanka Honeymoon", duration: "8 Days",
      img: "images/tours/honeymoon.jpg",
      desc: "Private villas, sunset beaches and misty hill-country hideaways — designed at an unhurried pace for two.",
      itinerary: ["Days 1–2: South coast — private beach time and sunset at Coconut Tree Hill", "Day 3: Galle Fort at leisure, boutique shopping and dining", "Days 4–5: Hill country — tea estate stay, train journey and waterfall picnic", "Day 6: Kandy — lake stroll and cultural evening", "Days 7–8: Relaxed final days and departure transfer"]
    },
    "island-highlights": {
      title: "Sri Lanka Island Highlights", duration: "12 Days",
      img: "images/tours/island-highlights.jpg",
      desc: "The complete island in one journey — culture, wildlife, hills and beaches, tailored around your interests.",
      itinerary: ["Days 1–3: Cultural Triangle — Sigiriya, Dambulla and Polonnaruwa", "Days 4–5: Kandy and the hill country tea region", "Days 6–7: Ella — train journey, waterfalls and viewpoints", "Days 8–9: Yala National Park wildlife experience", "Days 10–12: South coast beaches, Galle Fort and departure"]
    }
  };

  var backdrop = document.getElementById("tour-modal");
  if (!backdrop) return;
  var img = document.getElementById("modal-img");
  var title = document.getElementById("modal-title");
  var badge = document.getElementById("modal-badge");
  var desc = document.getElementById("modal-desc");
  var list = document.getElementById("modal-itinerary");
  var enquire = document.getElementById("modal-enquire");
  var lastFocus = null;

  function openModal(id) {
    var t = TOURS[id];
    if (!t) return;
    lastFocus = document.activeElement;
    img.src = t.img; img.alt = t.title;
    title.textContent = t.title;
    badge.textContent = "⏱ " + t.duration + "  ·  Sample itinerary";
    desc.textContent = t.desc;
    list.innerHTML = "";
    t.itinerary.forEach(function (step) {
      var li = document.createElement("li");
      li.textContent = step;
      list.appendChild(li);
    });
    enquire.href = "contact.html?service=Sri%20Lanka%20Tour&tour=" + encodeURIComponent(t.title);
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    backdrop.querySelector(".modal-close").focus();
  }
  function closeModal() {
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-tour]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.getAttribute("data-tour")); });
  });
  backdrop.querySelector(".modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
})();
