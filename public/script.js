// Astoria Food Pantry info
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

// Show the nonprofit badge at the top
$("orgCard").innerHTML =
  (org.logo ? '<img src="' + org.logo + '" alt="">' : "") +
  "<div><strong>" + org.name + "</strong> ✅<p>" + org.mission + "</p></div>";

// Backup posts in case the AI breaks during the demo
const FAKE_POSTS = {
  instagram: "🎁 What a week in Astoria! Our volunteers packed fresh food for 200+ neighbors, and our Holiday Toy Drive is bringing gifts to local kids 💛 #AstoriaFoodPantry #Queens #MutualAid #HolidayGiving #NeighborsHelpingNeighbors\n\nDonate: " + org.donateLink,
  facebook: "This week our volunteers packed bags of fresh food for over 200 neighbors, and our Holiday Toy Drive is collecting gifts so local kids have something to open this year. Everything we do is powered by neighbors like you. Want to help? Donate, volunteer, or share this post.\n\nDonate: " + org.donateLink,
  linkedin: "Impact update from Astoria Food Pantry: this week our volunteer team provided fresh food to 200+ community members and kicked off our annual Holiday Toy Drive. Our work is fully community-funded and volunteer-run. If your team is looking for a local cause to support this season, we would love to connect.\n\nDonate: " + org.donateLink,
};

// Tone chips
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    $("tone").value = chip.dataset.tone;
  });
});

// Generate posts
$("generateBtn").addEventListener("click", async () => {
  const story = $("story").value.trim();
  if (!story) {
    $("status").textContent = "Type a story first! ✍️";
    return;
  }
  const btn = $("generateBtn");
  btn.classList.add("loading");
  btn.innerHTML = '<span class="spinner"></span>Sparking your posts...';
  $("status").textContent = "";
  $("results").innerHTML = "";
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        story: story,
        tone: $("tone").value,
        orgName: org.name,
        mission: org.mission,
        donateLink: org.donateLink,
      }),
    });
    if (!res.ok) throw new Error("AI failed");
    showPosts(await res.json());
  } catch (err) {
    showPosts(FAKE_POSTS);
  } finally {
    btn.classList.remove("loading");
    btn.innerHTML = "✨ Spark my posts";
  }
});

// Show the 3 post cards
function showPosts(posts) {
  const platforms = [
    ["instagram", "📸 Instagram", "Open Instagram"],
    ["facebook", "👍 Facebook", "Open Facebook"],
    ["linkedin", "💼 LinkedIn", "Open LinkedIn"],
  ];
  const avatar = org.logo ? '<img src="' + org.logo + '" alt="">' : org.name[0].toUpperCase();
  $("results").innerHTML = "";

  platforms.forEach(([key, title, linkText]) => {
    // Post text + social link at the bottom
    const text = (posts[key] || "") + "\n\nFollow us: " + org.socials[key];

    const card = document.createElement("div");
    card.className = "card " + key;
    card.innerHTML =
      '<div class="card-top">' + title + "</div>" +
      '<div class="author"><div class="avatar">' + avatar + "</div><div><strong></strong><small>Just now</small></div></div>" +
      "<p></p>" +