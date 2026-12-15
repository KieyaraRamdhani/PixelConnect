// Pixel Connect interactive feed demo. All content remains in this browser.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feed-post-form");
  const list = document.getElementById("feed-post-list");
  if (!form || !list) return;

  const STORAGE_KEY = "pixelConnectPosts";
  const USER_KEY = "pixelConnectUser";
  const starterPosts = [
    {id:"sample-project-tools",title:"What tools are you using to organise your group project?",body:"I'm comparing a few ways to keep tasks, notes and deadlines in one place. What has worked well for your team?",category:"Projects",author:"Alex M.",createdAt:"2026-12-14T09:00:00.000Z",likes:2,liked:false,comments:[{id:"sample-comment-1",author:"Jamie K.",body:"A shared task board and one folder for notes has helped our group."}],sample:true},
    {id:"sample-learning-progress",title:"A small reminder: progress is still progress.",body:"Sharing notes, asking questions and trying again are all part of learning. What is one thing you understood this week that felt difficult last week?",category:"Learning",author:"Jamie K.",createdAt:"2026-12-13T09:00:00.000Z",likes:4,liked:false,comments:[],sample:true},
    {id:"sample-exam-prep",title:"How are you preparing for your next test?",body:"I am trying short revision sessions and practice questions instead of rereading everything. What study methods are working for you?",category:"Exam preparation",author:"Taylor R.",createdAt:"2026-12-12T09:00:00.000Z",likes:3,liked:false,comments:[],sample:true}
  ];
  const safeRead = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : starterPosts;
    } catch (_) { return starterPosts; }
  };
  let posts = safeRead();
  const user = (() => { try { return JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch (_) { return null; } })();
  const authorName = user && user.fullName ? user.fullName : "Guest student";
  const composerAvatar = document.getElementById("feed-composer-avatar");
  if (composerAvatar) composerAvatar.textContent = authorName.split(/\\s+/).map((part) => part[0] || "").slice(0,2).join("").toUpperCase();
  let activeFilter = "All";
  let sortMode = "for-you";
  const search = document.getElementById("feed-search");
  const status = document.getElementById("feed-form-status");
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); return true; } catch (_) { status.textContent = "Browser storage is unavailable. Your changes may not persist."; return false; } };
  const dateLabel = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Recently";
    return date.toLocaleDateString(undefined, {day:"numeric",month:"short",year:"numeric"});
  };
  const render = () => {
    const query = (search.value || "").trim().toLowerCase();
    const visible = posts.filter((post) => (activeFilter === "All" || post.category === activeFilter) && (!query || (post.title+" "+post.body+" "+post.category+" "+post.author).toLowerCase().includes(query)));
    list.replaceChildren();
    if (!visible.length) {
      const empty = document.createElement("p");
      empty.className = "pc-feed-empty";
      empty.textContent = "No posts match this view yet. Try another topic or start a conversation.";
      list.append(empty);
      return;
    }
    visible.slice().sort((a,b) => sortMode === "for-you" ? Number(b.likes||0)-Number(a.likes||0) || new Date(b.createdAt)-new Date(a.createdAt) : new Date(b.createdAt)-new Date(a.createdAt)).forEach((post) => {
      const card = document.createElement("article");
      card.className = "pc-feed-card";
      const comments = Array.isArray(post.comments) ? post.comments : [];
      const ownPost = !post.sample && post.author === authorName;
      card.innerHTML = '<div class="pc-feed-card-top"><div class="pc-feed-avatar" aria-hidden="true">'+escapeHtml(post.author.split(/\s+/).map((part)=>part[0]||"").slice(0,2).join("").toUpperCase())+'</div><div class="pc-feed-byline"><strong>'+escapeHtml(post.author)+'</strong><span>'+escapeHtml(post.category)+' · '+escapeHtml(dateLabel(post.createdAt))+'</span></div><span class="pc-feed-topic">'+escapeHtml(post.category)+'</span></div><h4>'+escapeHtml(post.title)+'</h4><p class="pc-feed-post-copy">'+escapeHtml(post.body).replace(/\n/g,"<br>")+'</p><div class="pc-feed-actions"><button type="button" data-like="'+escapeHtml(post.id)+'" aria-pressed="'+(post.liked ? "true":"false")+'">'+(post.liked ? "♥":"♡")+' Appreciate <span>'+Number(post.likes||0)+'</span></button><button type="button" data-comments="'+escapeHtml(post.id)+'">Comments <span>'+comments.length+'</span></button>'+(ownPost ? '<button type="button" class="pc-feed-delete" data-delete="'+escapeHtml(post.id)+'">Delete</button>':'')+'</div><div class="pc-feed-comments" id="comments-'+escapeHtml(post.id)+'" hidden><div class="pc-feed-comment-list">'+comments.map((comment)=>'<div class="pc-feed-comment"><strong>'+escapeHtml(comment.author)+'</strong><p>'+escapeHtml(comment.body)+'</p></div>').join("")+'</div><form class="pc-feed-comment-form" data-comment-form="'+escapeHtml(post.id)+'"><label class="sr-only" for="comment-'+escapeHtml(post.id)+'">Add a comment</label><input id="comment-'+escapeHtml(post.id)+'" name="comment" maxlength="300" required placeholder="Add to the conversation..."><button type="submit">Reply</button></form></div>';
      list.append(card);
    });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("feed-post-title").value.trim();
    const body = document.getElementById("feed-post-body").value.trim();
    const category = document.getElementById("feed-post-category").value;
    if (body.length < 8) { status.textContent = "Write at least 8 characters before posting."; return; }
    const finalTitle = title || body.split(/[.!?\\n]/)[0].slice(0,80) || "A student update";
    posts.push({id:"post-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),title:finalTitle,body,category,author:authorName,createdAt:new Date().toISOString(),likes:0,liked:false,comments:[],sample:false});
    save(); form.reset(); document.getElementById("feed-character-count").textContent = "0 / 1000";
    status.textContent = "Your post has been added to this browser's feed.";
    activeFilter = "All";
    document.querySelectorAll("[data-feed-filter]").forEach((button)=>button.classList.toggle("is-active",button.dataset.feedFilter==="All"));
    render();
  });
  document.getElementById("feed-post-body").addEventListener("input", (event) => { document.getElementById("feed-character-count").textContent = event.target.value.length+" / 1000"; });
  document.querySelectorAll("[data-feed-filter]").forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.feedFilter;
    document.querySelectorAll("[data-feed-filter]").forEach((item)=>item.classList.toggle("is-active",item===button));
    render();
  }));
  search.addEventListener("input", render);
  document.querySelectorAll("[data-feed-sort]").forEach((button) => button.addEventListener("click", () => {
    sortMode = button.dataset.feedSort;
    document.querySelectorAll("[data-feed-sort]").forEach((tab) => { const active = tab === button; tab.classList.toggle("is-active", active); tab.setAttribute("aria-selected", String(active)); });
    render();
  }));
  document.querySelectorAll("[data-trend]").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault(); activeFilter = link.dataset.trend;
    document.querySelectorAll("[data-feed-filter]").forEach((button) => button.classList.toggle("is-active", button.dataset.feedFilter === activeFilter));
    render();
    document.getElementById("feed-post-list").scrollIntoView({behavior:"smooth",block:"start"});
  }));
  list.addEventListener("click", (event) => {
    const like = event.target.closest("[data-like]");
    const remove = event.target.closest("[data-delete]");
    const commentsToggle = event.target.closest("[data-comments]");
    if (commentsToggle) {
      const panel = document.getElementById("comments-" + commentsToggle.dataset.comments);
      if (panel) panel.hidden = !panel.hidden;
    }
    if (like) {
      const post = posts.find((item)=>item.id===like.dataset.like);
      if (post) { post.liked = !post.liked; post.likes = Math.max(0,Number(post.likes||0)+(post.liked?1:-1)); save(); render(); }
    }
    if (remove) {
      const post = posts.find((item)=>item.id===remove.dataset.delete);
      if (post && !post.sample && post.author===authorName && window.confirm("Delete this post from this browser?")) { posts=posts.filter((item)=>item.id!==post.id); save(); render(); }
    }
  });
  list.addEventListener("submit", (event) => {
    const commentForm = event.target.closest("[data-comment-form]");
    if (!commentForm) return;
    event.preventDefault();
    const field = commentForm.elements.comment;
    const body = field.value.trim();
    if (!body) return;
    const post = posts.find((item)=>item.id===commentForm.dataset.commentForm);
    if (!post) return;
    post.comments = Array.isArray(post.comments) ? post.comments : [];
    post.comments.push({id:"comment-"+Date.now(),author:authorName,body});
    save(); render();
  });
  render();
});