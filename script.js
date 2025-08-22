
const posts = [
  { title: "AI Revolution", category: "Tech", desc: "Exploring the future of AI.", date: "Aug 15, 2025", img: "images/image1.jpeg" },
  { title: "Top 5 Travel Spots", category: "Travel", desc: "Places you must visit!", date: "Aug 12, 2025", img: "images/image2.jpg" },
  { title: "Healthy Recipes", category: "Food", desc: "Easy meals to cook.", date: "Aug 10, 2025", img: "images/image3.jpeg" },
  { title: "Web Development Trends", category: "Tech", desc: "What’s new in 2025?", date: "Aug 8, 2025", img: "images/image4.jpg" },
  { title: "Beach Adventures", category: "Travel", desc: "Summer vacation ideas.", date: "Aug 6, 2025", img: "images/image5.jpeg" },
  { title: "Street Food Tour", category: "Food", desc: "Tasting the world.", date: "Aug 5, 2025", img: "images/image6.jpeg" },
  { title: "Building Scalable Web Applications with React", category: "Tech", date: "Aug 15, 2025", desc: "Exploring modern React patterns and best practices for creating maintainable, scalable applications that can grow with your business needs.", img: "images/image7.jpeg" },
  {title: "Digital Nomad Life: The Reality Check", desc: "The honest truth about working remotely while traveling, including the challenges nobody talks about.", category: "Travel",date: "Dec 5, 2024" , img : "images/image8.jpeg"},
  {title: "Fermentation 101: Making Your Own Kimchi",desc: "Learn the ancient art of fermentation by making traditional Korean kimchi at home with simple ingredients.",category: "Food",date: "Dec 24, 2024",img : "images/image9.jpeg"},
  {title: "Machine Learning in 2025: What's Next?",desc: "Analyzing the latest trends in AI and machine learning, from large language models to computer vision breakthroughs.",category: "Tech",date: "Jan 08, 2024",img: "images/image10.jpeg"},
  {title: "CSS Grid vs Flexbox: When to Use Each",desc: "A practical guide to choosing between CSS Grid and Flexbox for different layout challenges in modern web design.",category: "Tech",date: "Dec 28,2021", img: "images/image11.png" }
];

const postsPerPage = 3;
let currentPage = 1;
let currentCategory = "all";

function renderPosts() {
  const blogContainer = document.getElementById("blogContainer");
  blogContainer.innerHTML = "";

let filteredPosts = currentCategory === "all" ? posts : posts.filter(p => p.category === currentCategory);

let start = (currentPage - 1) * postsPerPage;
let end = start + postsPerPage;
let paginatedPosts = filteredPosts.slice(start, end);

paginatedPosts.forEach(post => {
  blogContainer.innerHTML += `
  <div class="card">
    <img src="${post.img}" alt="${post.title}">
    <h3>${post.title}</h3>
    <p>${post.desc}</p><hr>
    <div class="date">${post.date} | ${post.category}</div>
  </div>`;
});

  renderPagination(filteredPosts.length);
}
function renderPagination(totalPosts) {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  let totalPages = Math.ceil(totalPosts / postsPerPage);
  for (let i = 1; i <= totalPages; i++) {
    pagination.innerHTML += `<button class="${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }
}

function goToPage(page) {
  currentPage = page;
  renderPosts();
}

function filterPosts(category) {
  currentCategory = category;
  currentPage = 1;
  document.querySelectorAll(".filter button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
  renderPosts();
}

 renderPosts();