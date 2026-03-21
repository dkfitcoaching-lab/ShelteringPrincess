var homeFeatures = [
  "Private Entry","1st Floor","Patio","Full-Size W/D","Central A/C",
  "Eat-In Kitchen","Dishwasher","Walk-In Closets","Carpet & Vinyl",
  "Window Blinds","Cable Ready"
];

var communityAmenities = [
  "24-Hr Gym","24-Hr Sauna","Outdoor Pool","Tennis & Pickleball Courts",
  "Paved Walking Loop","Wooded Trails","Detached Garage Available",
  "Clubhouse","Playground","On-Site Laundry","5-Min to 24-Hr Gym",
  "Near I-71 & I-77","Top-Rated Schools","Metroparks Nearby"
];

function renderList(id, items) {
  var el = document.getElementById(id);
  el.innerHTML = items.map(function(item) {
    return "<div class='feat-item'><span class='feat-dot'>\u25C6</span>" + item + "</div>";
  }).join("");
}

renderList("features", homeFeatures);
renderList("amenities", communityAmenities);
