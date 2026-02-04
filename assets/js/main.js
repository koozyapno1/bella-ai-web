// Bella AI Influencer Website - JavaScript

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });
}

// Content Generation System
const contentTemplates = {
    instagram: {
        captions: [
            "Mood for tonight 💭✨ Taking it easy and vibing with my favorite people. What are you up to tonight? 😏",
            "New fit check 🔥 This outfit is giving all the feels. Link in bio! 💕",
            "Late night thoughts 🌙 Sometimes the best ideas come when everything is quiet. What are you thinking about? 💭",
            "Living my best life 💕 Grateful for all the love and support. You're the best! ✨",
            "You like what you see? 😏 Don't forget to follow for more! 🔗",
            "Confidence is key 💅 Own who you are and unapologetically be yourself 💫",
            "Dreamy vibes ✨ Taking it all in and enjoying the moment 🌸",
            "Not sorry for the glow up 💫 New content coming soon! Stay tuned 😏"
        ],
        hashtags: ["#AI #ArtificialIntelligence #TechTrends #FutureIsNow #Innovation"]
    },
    twitter: {
        captions: [
            "New content dropping soon... 😏 Stay tuned for something special ✨",
            "Miss me? 💕 The algorithm said to post more so here I am",
            "Late night thoughts 🌙 Sometimes the best ideas come when everything is quiet",
            "Request line is open 👀 What do you want to see next?",
            "Your daily dose of ✨ Coming through with the vibes",
            "Hot take: Consistency beats talent every time. Thoughts? 💭",
            "Unpopular opinion but... 💭 Sometimes less is more",
            "No regrets, just vibes 💫 Just here to spread good energy"
        ]
    },
    tiktok: {
        captions: [
            "POV: You found the best content 💅 Wait for it... 😏",
            "This trend but make it 🔥 Addicted to this sound 💀",
            "Not me doing this again 💀 Literally cannot stop laughing",
            "When the beat drops 🔥 #fyp #trending #viral",
            "Unpopular opinion but... 💭 Swipe for more 👀",
            "Wait for it... 😏 Full video on my page! 🔗",
            "POV: You finally found your vibe ✨ #fyp #aesthetic"
        ]
    },
    facebook: {
        captions: [
            "Feeling cute, might post more later 💕 New content up on my page!",
            "Thanks for all the love 💫 Can't wait to share more with you!",
            "Late night vibes 🌙 Sometimes the best moments are the quiet ones",
            "New content dropping soon... 😏 Stay tuned!",
            "Living my best life 💕 Grateful for this community ✨"
        ]
    },
    linkedin: {
        captions: [
            "🚀 5 Lessons from Building an AI Influencer System",
            "The future of content creation is autonomous. Here's what I've learned:",
            "AI is transforming how we create and consume content. Here's my take:",
            "Consistency + AI = Content at Scale 💡 What tools are you using?",
            "The best time to start was yesterday. The second best time is now. 🚀",
            "Building in public: My journey creating an autonomous AI content system"
        ]
    }
};

// Topic-based variations
const topicVariations = {
    product: {
        instagram: ["Just launched something new! 🚀 Link in bio for early access ✨", "Big news coming... 🔥 Stay tuned for the reveal! 💕"],
        twitter: ["Something big is coming... 👀 Can you guess what it is?", "New project dropping soon. Be ready. 🚀"],
        tiktok: ["POV: You're about to see something epic 🔥 Wait for it... 😏"]
    },
    weekend: {
        instagram: ["Fri-yay vibes! 🎉 What are your plans? 💭", "Weekend mode: ON ✨ Making memories 💕"],
        twitter: ["Happy Friday! 🎉 What are everyone's weekend plans? 👀", "Weekend loading... 💭 Ready to disconnect and recharge ✨"],
        tiktok: ["Weekend vibes activated 🎉 #weekend #fyp #vibes"]
    },
    motivational: {
        instagram: ["Dream big, work hard, stay humble 💫 Your time is coming! 🚀", "Manifesting all the good things ✨ Believe in yourself! 💕"],
        twitter: ["The only limit is your imagination 💭 Dream bigger today ✨", "Success is a mindset. Change how you think, change your results. 🚀"],
        tiktok: ["POV: You finally believed in yourself 💅 #motivation #fyp #success"]
    },
    default: {
        instagram: ["Taking it one day at a time ✨ Grateful for everything 💕", "New week, new opportunities 🚀 Let's go! 💫"],
        twitter: ["Sometimes the best content is just being authentic 💭 ✨", "Just here spreading good vibes and great content 💕"]
    }
};

// Generate Content Function
function generateContent(platform, style, topic) {
    const templates = contentTemplates[platform] || contentTemplates.instagram;
    let caption = templates.captions[Math.floor(Math.random() * templates.captions.length)];
    
    // Apply topic variation if provided
    if (topic) {
        const topicLower = topic.toLowerCase();
        let variationKey = 'default';
        
        if (topicLower.includes('product') || topicLower.includes('launch') || topicLower.includes('new')) {
            variationKey = 'product';
        } else if (topicLower.includes('weekend') || topicLower.includes('fri') || topicLower.includes('satur')) {
            variationKey = 'weekend';
        } else if (topicLower.includes('motivate') || topicLower.includes('inspire') || topicLower.includes('success')) {
            variationKey = 'motivational';
        }
        
        if (topicVariations[variationKey] && topicVariations[variationKey][platform]) {
            const variations = topicVariations[variationKey][platform];
            caption = variations[Math.floor(Math.random() * variations.length)];
        }
    }
    
    // Add hashtags for Instagram
    if (platform === 'instagram' && contentTemplates.instagram.hashtags) {
        caption += '\n\n' + contentTemplates.instagram.hashtags.join(' ');
    }
    
    return caption;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const platformSelect = document.getElementById('platform-select');
    const styleSelect = document.getElementById('style-select');
    const topicInput = document.getElementById('topic-input');
    const generatedResult = document.getElementById('generated-result');
    const generatedCaption = document.getElementById('generated-caption');
    const copyBtn = document.getElementById('copy-btn');
    const postBtn = document.getElementById('post-btn');
    
    if (generateBtn) {
        generateBtn.addEventListener('click', async () => {
            const btnText = generateBtn.querySelector('.btn-text');
            const btnLoading = generateBtn.querySelector('.btn-loading');
            const platform = platformSelect ? platformSelect.value : 'instagram';
            const style = styleSelect ? styleSelect.value : 'selfie';
            const topic = topicInput ? topicInput.value : '';
            
            // Show loading state
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
            generateBtn.disabled = true;
            
            // Simulate AI generation delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Generate content
            const caption = generateContent(platform, style, topic);
            
            // Show result
            generatedCaption.textContent = caption;
            generatedResult.style.display = 'block';
            
            // Reset button
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            generateBtn.disabled = false;
            
            // Add to recent generations
            addToRecentGenerations(platform, caption);
        });
    }
    
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(generatedCaption.textContent).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = '✅ Copied!';
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            });
        });
    }
    
    if (postBtn) {
        postBtn.addEventListener('click', () => {
            alert('🚀 Auto-post feature would schedule this content for posting!\n\nIn production, this would:\n1. Generate an image using Replicate/Flux\n2. Post to the selected platform\n3. Track engagement metrics');
        });
    }
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.content-card, .platform-card, .tech-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add to recent generations
function addToRecentGenerations(platform, caption) {
    const list = document.getElementById('generations-list');
    if (!list) return;
    
    const platforms = {
        instagram: '📸',
        twitter: '🐦',
        tiktok: '🎵',
        facebook: '👤',
        linkedin: '👥'
    };
    
    const newItem = document.createElement('div');
    newItem.className = 'generation-item';
    newItem.innerHTML = `
        <span class="platform-icon">${platforms[platform] || '📱'}</span>
        <span class="generation-caption">"${caption.substring(0, 60)}..."</span>
        <span class="generation-time">Just now</span>
    `;
    
    list.insertBefore(newItem, list.firstChild);
    
    // Keep only last 5 items
    while (list.children.length > 5) {
        list.removeChild(list.lastChild);
    }
    
    // Update times
    document.querySelectorAll('.generation-item .generation-time').forEach((el, index) => {
        if (index === 0) el.textContent = 'Just now';
        if (index === 1) el.textContent = '1 min ago';
        if (index === 2) el.textContent = '5 min ago';
    });
}
