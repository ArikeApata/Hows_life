// ==========================================
//  LUMIÈRE BLOG — POSTS DATA
// ==========================================

const POSTS = [
  {
    id: 1,
    title: "Why I Started Waking Up at 5AM (And Actually Loved It)",
    excerpt: "A month-long experiment in early mornings and what it taught me about discipline, solitude, and the version of myself I'd been ignoring.",
    category: "Lifestyle",
    tag: "lifestyle",
    date: "April 8, 2026",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop",
    url: "pages/lifestyle.html"
  },
  {
    id: 2,
    title: "The Girl I Was at Eighteen vs. The Woman I Am Now",
    excerpt: "A letter to my younger self — full of grace, a little grief, and a lot of gratitude for all the growing pains.",
    category: "Growing Up",
    tag: "growing",
    date: "April 3, 2026",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&auto=format&fit=crop",
    url: "pages/growing-up.html"
  },
  {
    id: 3,
    title: "AFRONATION Lagos 2026: A Night That Redefined Joy",
    excerpt: "Thousands of bodies, one heartbeat. Here's everything that made this year's Afronation the cultural moment of the decade.",
    category: "Events",
    tag: "events",
    date: "March 30, 2026",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop",
    url: "pages/events.html"
  },
  {
    id: 4,
    title: "Building a Capsule Wardrobe for the Intentional Woman",
    excerpt: "Forty pieces, infinite outfits. How to dress beautifully without the decision fatigue or the clutter.",
    category: "Lifestyle",
    tag: "lifestyle",
    date: "March 25, 2026",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop",
    url: "pages/lifestyle.html"
  },
  {
    id: 5,
    title: "On Friendships That Fade and Letting Go With Love",
    excerpt: "Not every connection is meant to last forever — and learning that was one of the most loving things I ever did for myself.",
    category: "Growing Up",
    tag: "growing",
    date: "March 20, 2026",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&sat=-30",
    url: "pages/growing-up.html"
  },
  {
    id: 6,
    title: "Abuja Arts & Culture Festival: The Recap You Need",
    excerpt: "Three days, sixty artists, one unforgettable weekend. A full breakdown of the performances, installations, and moments that moved us.",
    category: "Events",
    tag: "events",
    date: "March 14, 2026",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&auto=format&fit=crop",
    url: "pages/events.html"
  }
];

// Render posts into a grid container
function renderPosts(containerId, posts = POSTS, limit = 6) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const tagColors = {
    lifestyle: '#c98b7a',
    growing: '#9aad9a',
    events: '#c98b7a'
  };

  const slice = posts.slice(0, limit);

  container.innerHTML = slice.map(post => `
    <article class="post-card fade-up stagger-children" style="--delay:${(slice.indexOf(post) * 0.08)}s">
      <div class="post-card__img zoom-on-hover">
        <img src="${post.image}" alt="${post.title}" loading="lazy" />
      </div>
      <div class="post-card__body">
        <span class="post-card__tag" style="color:${tagColors[post.tag] || '#c98b7a'}">${post.category}</span>
        <h3 class="post-card__title">${post.title}</h3>
        <p class="post-card__excerpt">${post.excerpt}</p>
        <div class="post-card__footer">
          <span class="post-card__date">${post.date}</span>
          <a href="${post.url}" class="post-card__read">Read →</a>
        </div>
      </div>
    </article>
  `).join('');

  // Trigger fade-up for injected elements
  requestAnimationFrame(() => {
    container.querySelectorAll('.fade-up').forEach(el => {
      setTimeout(() => el.classList.add('visible'), 100);
    });
  });
}
