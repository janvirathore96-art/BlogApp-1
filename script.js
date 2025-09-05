document.addEventListener("DOMContentLoaded", () => {
  const initialPosts = [
    {
      id: 1,
      title: "The Art of Minimalist Web Design",
      author: "Admin",
      date: "2025-09-05",
      category: "Web Development",
      excerpt:
        "Discover how simplicity can lead to more effective and beautiful websites. Less is truly more...",
    },
    {
      id: 2,
      title: "A Guide to Classic Literature",
      author: "Admin",
      date: "2025-09-02",
      category: "Books",
      excerpt:
        "Dive into the world of classic literature with our top 10 must-read books for any enthusiast.",
    },
    {
      id: 3,
      title: "Traveling on a Budget",
      author: "Admin",
      date: "2025-08-28",
      category: "Lifestyle",
      excerpt:
        "Explore the world without breaking the bank. Here are our essential tips for budget-friendly travel.",
    },
    {
      id: 4,
      title: "Introduction to CSS Gradients",
      author: "Admin",
      date: "2025-08-25",
      category: "Web Development",
      excerpt:
        "Unlock the power of gradients to create stunning, modern user interfaces without using images.",
    },
  ];

  if (!localStorage.getItem("blogPosts")) {
    localStorage.setItem("blogPosts", JSON.stringify(initialPosts));
  }
  const posts = JSON.parse(localStorage.getItem("blogPosts"));

  
  const postsContainer = document.getElementById("posts-container");
  if (postsContainer) {
    if (posts.length === 0) {
      postsContainer.innerHTML = "<p>No posts yet. Why not write one?</p>";
    } else {
      posts.forEach((post, index) => {
        const postElement = document.createElement("article");
        postElement.className = "post-item";

        postElement.style.animationDelay = `${index * 100}ms`;

        postElement.innerHTML = `
          <h2 class="post-item-title"><a href="post.html?id=${post.id}">${post.title}</a></h2>
          <div class="post-item-meta">
            <span>By ${post.author} on ${post.date}</span> | 
            <span>Category: <a href="#">${post.category}</a></span>
          </div>
          <p class="post-item-excerpt">${post.excerpt}</p>
          <a href="post.html?id=${post.id}" class="btn">Read More</a>
        `;
        postsContainer.appendChild(postElement);
      });
    }
  }

  
  if (!document.getElementById("scrollToTopBtn")) {
    const scrollToTopBtn = document.createElement("button");
    scrollToTopBtn.innerHTML = "↑";
    scrollToTopBtn.id = "scrollToTopBtn";
    document.body.appendChild(scrollToTopBtn);

    window.onscroll = () => {
      if (
        document.body.scrollTop > 100 ||
        document.documentElement.scrollTop > 100
      ) {
        scrollToTopBtn.classList.add("show");
      } else {
        scrollToTopBtn.classList.remove("show");
      }
    };

    scrollToTopBtn.onclick = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }


  const showSignupBtn = document.getElementById("show-signup");
  const showLoginBtn = document.getElementById("show-login");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  if (showSignupBtn && showLoginBtn && loginForm && signupForm) {
    showSignupBtn.addEventListener("click", (e) => {
      e.preventDefault();
      loginForm.classList.remove("active");
      signupForm.classList.add("active");
    });

    showLoginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      signupForm.classList.remove("active");
      loginForm.classList.add("active");
    });
  }
});
