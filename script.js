// ===== VIDEO DATABASE =====
const allVideos = [
    // Music
    { cat: 'Music', thumb: 'https://img.youtube.com/vi/LHCob76kigA/mqdefault.jpg', title: 'Wafaon Ki Hum Ko Tawaqqu Nahi Tha – Full Song', channel: 'T-Series', views: '1.2M views', time: '3 months ago', dur: '4:32' },
    { cat: 'Music', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg', title: 'Tere Bina Zindagi – Sad Song 2024', channel: 'Speed Records', views: '3.4M views', time: '1 month ago', dur: '5:01' },
    { cat: 'Music', thumb: 'https://img.youtube.com/vi/reUZRyXxUs4/mqdefault.jpg', title: 'Arijit Singh – Ek Tarfa (Official Video)', channel: 'Arijit Singh Official', views: '12M views', time: '6 months ago', dur: '4:18' },
    { cat: 'Music', thumb: 'https://img.youtube.com/vi/YQHsXMglC9A/mqdefault.jpg', title: 'Rahat Fateh Ali Khan – Zaroori Tha', channel: 'ZeeMusicCompany', views: '8.9M views', time: '2 years ago', dur: '6:24' },
    { cat: 'Music', thumb: 'https://img.youtube.com/vi/Sagg08DrO5U/mqdefault.jpg', title: 'Naina Da Kya Kasoor – Andhadhun OST', channel: 'T-Series', views: '200M views', time: '6 years ago', dur: '3:52' },
    { cat: 'Music', thumb: 'https://img.youtube.com/vi/eSBMT1YqBCk/mqdefault.jpg', title: 'Shayad – Love Aaj Kal | Arijit Singh', channel: 'T-Series', views: '350M views', time: '4 years ago', dur: '4:41' },

    // Gaming
    { cat: 'Gaming', thumb: 'https://img.youtube.com/vi/QdBZExpgErs/mqdefault.jpg', title: 'GTA 6 Official Trailer Reaction & Breakdown', channel: 'GameSpot', views: '5.2M views', time: '3 weeks ago', dur: '18:23' },
    { cat: 'Gaming', thumb: 'https://img.youtube.com/vi/y6120QOlsfU/mqdefault.jpg', title: 'Minecraft 1.21 – All New Features Explained', channel: 'Dream', views: '7.8M views', time: '2 months ago', dur: '22:11' },
    { cat: 'Gaming', thumb: 'https://img.youtube.com/vi/2SUwOgmvzK4/mqdefault.jpg', title: 'Fortnite Chapter 5 – Best Tips & Tricks', channel: 'SypherPK', views: '1.1M views', time: '5 days ago', dur: '14:55' },
    { cat: 'Gaming', thumb: 'https://img.youtube.com/vi/0e3GPea1Tyg/mqdefault.jpg', title: 'Call of Duty Warzone – Solo Win Gameplay', channel: 'NICKMERCS', views: '900K views', time: '1 week ago', dur: '28:40' },

    // Films
    { cat: 'Films', thumb: 'https://img.youtube.com/vi/8ugaeA-nMTc/mqdefault.jpg', title: 'Top 10 Must-Watch Movies of 2024', channel: 'CineMania', views: '2.3M views', time: '1 month ago', dur: '15:48' },
    { cat: 'Films', thumb: 'https://img.youtube.com/vi/Way9Dexny3w/mqdefault.jpg', title: 'Dune Part 2 – Full Review & Analysis', channel: 'Screen Junkies', views: '4.1M views', time: '2 months ago', dur: '20:34' },
    { cat: 'Films', thumb: 'https://img.youtube.com/vi/RRYMEMCKrWo/mqdefault.jpg', title: 'Best Pakistani Movies 2024 – Must Watch List', channel: 'Film Dost', views: '560K views', time: '3 months ago', dur: '12:10' },

    // Sports
    { cat: 'Sports', thumb: 'https://img.youtube.com/vi/qWCT2Zi4Woc/mqdefault.jpg', title: 'Pakistan vs India Cricket Highlights – T20 World Cup', channel: 'ICC Official', views: '45M views', time: '2 weeks ago', dur: '18:54' },
    { cat: 'Sports', thumb: 'https://img.youtube.com/vi/mqqft2x_Aa4/mqdefault.jpg', title: 'Ronaldo vs Messi – All Time Goals Comparison', channel: 'GOAL', views: '22M views', time: '6 months ago', dur: '25:03' },
    { cat: 'Sports', thumb: 'https://img.youtube.com/vi/wowKwGOOeWQ/mqdefault.jpg', title: 'NBA Finals 2024 Highlights – Best Plays', channel: 'NBA', views: '8.4M views', time: '4 months ago', dur: '10:22' },

    // News
    { cat: 'News', thumb: 'https://img.youtube.com/vi/5qap5aO4i9A/mqdefault.jpg', title: 'Breaking News – Current Affairs Pakistan 2024', channel: 'ARY News', views: '220K views', time: '1 day ago', dur: '23:45' },
    { cat: 'News', thumb: 'https://img.youtube.com/vi/inpok4MKVLM/mqdefault.jpg', title: 'World Economy Update – Global Markets Today', channel: 'BBC News', views: '1.2M views', time: '3 hours ago', dur: '15:30' },

    // Trending
    { cat: 'Trending', thumb: 'https://img.youtube.com/vi/1aA1WGON49E/mqdefault.jpg', title: 'Top 10 Programming Languages to Learn in 2024', channel: 'Tech With Tim', views: '3.5M views', time: '5 months ago', dur: '14:22' },
    { cat: 'Trending', thumb: 'https://img.youtube.com/vi/aircAruvnKk/mqdefault.jpg', title: 'AI is Changing Everything – Here is What You Need to Know', channel: 'Fireship', views: '6.7M views', time: '2 months ago', dur: '11:15' },

    // HTML & CSS
    { cat: 'HTML & CSS', thumb: 'https://img.youtube.com/vi/G3e-cpL7ofc/mqdefault.jpg', title: 'Build a Complete Website with HTML & CSS', channel: 'Web Dev Simplified', views: '850K views', time: '1 month ago', dur: '1:12:47' },
    { cat: 'HTML & CSS', thumb: 'https://img.youtube.com/vi/phWxA89Dy94/mqdefault.jpg', title: 'CSS Grid & Flexbox – Master Modern Layouts', channel: 'Kevin Powell', views: '500K views', time: '2 months ago', dur: '45:18' },
    { cat: 'HTML & CSS', thumb: 'https://img.youtube.com/vi/pfaSUYaSgRo/mqdefault.jpg', title: 'Tailwind CSS Crash Course – Build UI Fast', channel: 'Fireship', views: '760K views', time: '7 months ago', dur: '11:56' },
    { cat: 'HTML & CSS', thumb: 'https://img.youtube.com/vi/srvUrASNj0s/mqdefault.jpg', title: 'Responsive Web Design – Full Course for Beginners', channel: 'freeCodeCamp', views: '2.1M views', time: '1 year ago', dur: '4:20:15' },

    // JavaScript
    { cat: 'JavaScript', thumb: 'https://img.youtube.com/vi/hdI2bqOjy3c/mqdefault.jpg', title: 'JavaScript Crash Course – ES6, Promises, Async/Await', channel: 'Traversy Media', views: '2.1M views', time: '8 months ago', dur: '2:01:05' },
    { cat: 'JavaScript', thumb: 'https://img.youtube.com/vi/y17RuWkWdn8/mqdefault.jpg', title: 'JavaScript DOM Manipulation – Full Guide', channel: 'Web Dev Simplified', views: '1.5M views', time: '6 months ago', dur: '1:05:00' },
    { cat: 'JavaScript', thumb: 'https://img.youtube.com/vi/lkIFF4maKMU/mqdefault.jpg', title: '100 JavaScript Concepts you MUST Know', channel: 'Fireship', views: '4.8M views', time: '9 months ago', dur: '12:33' },

    // React
    { cat: 'React', thumb: 'https://img.youtube.com/vi/bMknfKXIFA8/mqdefault.jpg', title: 'React JS Full Course – Build 5 Projects', channel: 'freeCodeCamp', views: '1.8M views', time: '4 months ago', dur: '5:45:30' },
    { cat: 'React', thumb: 'https://img.youtube.com/vi/O6P86uwfdR0/mqdefault.jpg', title: 'React Hooks Explained – useState, useEffect, useContext', channel: 'Codevolution', views: '900K views', time: '5 months ago', dur: '58:40' },

    // Python
    { cat: 'Python', thumb: 'https://img.youtube.com/vi/_uQrJ0TkZlc/mqdefault.jpg', title: 'Python for Beginners – Full Tutorial (2024)', channel: 'Programming with Mosh', views: '9.2M views', time: '11 months ago', dur: '6:14:38' },
    { cat: 'Python', thumb: 'https://img.youtube.com/vi/o0X2CeM-kBk/mqdefault.jpg', title: 'Python Django Full Course – Build a Web App', channel: 'Tech With Tim', views: '3.1M views', time: '7 months ago', dur: '3:45:00' },

    // Live
    { cat: 'Live', thumb: 'https://img.youtube.com/vi/3AtDnEC4zak/mqdefault.jpg', title: '🔴 LIVE – Coke Studio Session', channel: 'Coke Studio', views: '42K watching', time: 'LIVE', dur: 'LIVE', isLive: true },
    { cat: 'Live', thumb: 'https://img.youtube.com/vi/qWCT2Zi4Woc/mqdefault.jpg', title: '🔴 LIVE – Pakistan Super League T20', channel: 'PCB Official', views: '110K watching', time: 'LIVE', dur: 'LIVE', isLive: true },

    // Recommended
    { cat: 'Recommended', thumb: 'https://img.youtube.com/vi/ENrzD9HAZK4/mqdefault.jpg', title: 'Node.js & Express – REST API Tutorial', channel: 'Traversy Media', views: '3M views', time: '1 year ago', dur: '1:48:22' },
    { cat: 'Recommended', thumb: 'https://img.youtube.com/vi/G3e-cpL7ofc/mqdefault.jpg', title: 'How to Build a YouTube Clone – Step by Step', channel: 'Clever Programmer', views: '1.1M views', time: '2 years ago', dur: '2:30:00' },
];

// ===== AVATAR COLOR =====
const COLORS = ['#e53935', '#8e24aa', '#1e88e5', '#00897b', '#f4511e', '#6d4c41', '#546e7a', '#43a047'];

function avatarColor(str) {
    let hash = 0;
    for (let c of str) hash = c.charCodeAt(0) + ((hash << 5) - hash);
    return COLORS[Math.abs(hash) % COLORS.length];
}

// ===== RENDER VIDEOS =====
const grid = document.getElementById('videoGrid');

function render(cat) {
    const list = cat === 'All' ? allVideos : allVideos.filter(v => v.cat === cat);
    grid.innerHTML = '';

    if (!list.length) {
        grid.innerHTML = `
            <div class="empty-state">
                <span class="material-icons">videocam_off</span>
                <p>No videos in this category yet.</p>
            </div>`;
        return;
    }

    list.forEach((v, i) => {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.style.animationDelay = i * 35 + 'ms';
        card.innerHTML = `
            <div class="thumbnail-wrap">
                <img src="${v.thumb}" alt="${v.title}" loading="lazy"
                     onerror="this.src='https://placehold.co/480x270/1a1a1a/555?text=Video'">
                ${v.isLive
                    ? `<span class="live-badge">● LIVE</span>`
                    : `<span class="duration">${v.dur}</span>`}
            </div>
            <div class="video-meta">
                <div class="ch-avatar" style="background:${avatarColor(v.channel)}">${v.channel[0]}</div>
                <div class="video-info">
                    <div class="video-title">${v.title}</div>
                    <div class="channel-name">${v.channel}</div>
                    <div class="video-stats">${v.views} • ${v.time}</div>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}

// ===== SET ACTIVE CATEGORY =====
function setCategory(cat) {
    render(cat);
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
    document.querySelectorAll('.sidebar-item[data-cat]').forEach(s => s.classList.toggle('active', s.dataset.cat === cat));
}

// ===== CHIP CLICKS =====
document.getElementById('chips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip) setCategory(chip.dataset.cat);
});

// ===== SIDEBAR CLICKS =====
document.querySelectorAll('.sidebar-item[data-cat]').forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault();
        setCategory(item.dataset.cat);
        if (window.innerWidth <= 768) closeSidebar();
    });
});

// ===== HAMBURGER / SIDEBAR TOGGLE =====
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
}

document.getElementById('menuBtn').addEventListener('click', () => {
    if (window.innerWidth <= 768) {
        sidebar.classList.contains('open') ? closeSidebar() : (sidebar.classList.add('open'), overlay.classList.add('open'));
    }
});

overlay.addEventListener('click', closeSidebar);

// ===== MOBILE SEARCH TOGGLE =====
document.getElementById('searchToggle').addEventListener('click', () => {
    document.getElementById('mobileSearch').classList.toggle('open');
});

// ===== INIT =====
render('All');