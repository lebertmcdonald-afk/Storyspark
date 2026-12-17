const org = {
  name: "Astoria Food Pantry",
  mission: "A neighbor-to-neighbor pantry in Queens, volunteer-run and donation-based, sharing free food, clothes, and books with 200+ people every week.",
  donateLink: "https://www.astoriafoodpantry.org",
  logo: "",
  socials: {
    instagram: "https://www.instagram.com/astoriafoodpantry",
    facebook: "https://www.facebook.com/search/top?q=astoria%20food%20pantry",
    linkedin: "https://www.linkedin.com/search/results/all/?keywords=astoria%20food%20pantry",
  },
};

const $ = (id) => document.getElementById(id);

$("orgCard").innerHTML = "<div><strong>" + org.name + "</strong> ✅<p>" + org.mission + "</p></div>";

const FAKE_POSTS = {
  instagram: "🎁 What a week in Astoria! Our volunteers packed fresh food for 200+ neighbors, and our Holiday Toy Drive is bringing gifts to local kids 💛 #AstoriaFoodPantry #Queens #MutualAid #HolidayGiving\n\nDonate: " + org.donateLink,
  facebook: "This week our volunteers packed bags of fresh food for over 200 neighbors, and our Holiday Toy Drive is collecting gifts so local kids have something to open this year. Want to help? Donate, volunteer, or share this post.\n\nDonate: " + org.donateLink,
  linkedin: "Impact update from Astoria Food Pantry: this week our volunteers provided fresh food to 200+ community members and kicked off our annual Holiday Toy Drive. Our work is fully community-funded and volunteer-run.\n\nDonate: " + org.donateLink,
};

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    $("tone").value = chip.dataset.tone;
  });
});

$("generateBtn").addEventListener("click", async () => {
  const story = $("story").value.trim();
  if (!story) { $("status").textContent = "Type a story first!"; return; }
  const btn = $("generateBtn");
  btn.innerHTML = '<span class="spinner"></span>Sparking your posts...';
  $("results").innerHTML = "";
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ story: story, tone: $("tone").value, orgName: org.name, mission: org.mission, donateLink: org.donateLink }),
    });
    if (!res.ok) throw new Error("AI failed");
    showPosts(await res.json());
  } catch (err) {
    showPosts(FAKE_POSTS);
  }
  btn.innerHTML = "✨ Spark my posts";
});

function showPosts(posts) {
  const platforms = [
    ["instagram", "📸 Instagram", "Open Instagram"],
    ["facebook", "👍 Facebook", "Open Facebook"],
    ["linkedin", "💼 LinkedIn", "Open LinkedIn"],
  ];
  $("results").innerHTML = "";
  platforms.forEach(([key, title, linkText]) => {
    const text = (posts[key] || "") + "\n\nFollow us: " + org.socials[key];
    const card = document.createElement("div");
    card.className = "card " + key;
    card.innerHTML =
      '<div class="card-top">' + title + "</div>" +
      '<div class="author"><div class="avatar">A</div><div><strong>' + org.name + "</strong><small>Just now</small></div></div>" +
      "<p></p>" +
      '<div class="card-actions"><a class="social-link" href="' + org.socials[key] + '" target="_blank">' + linkText + ' ↗</a><button type="button">📋 Copy</button></div>';
    card.querySelector("p").textContent = text;
    card.querySelector("button").addEventListener("click", (e) => {
      navigator.clipboard.writeText(text);
      e.target.textContent = "Copied! ✅";
    });
    $("results").appendChild(card);
  });
  $("results").scrollIntoView({ behavior: "smooth" });
}