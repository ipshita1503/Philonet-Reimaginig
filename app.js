const app = {
    currentScreen: 'home',

    navTo: function(screenId) {
        // Handle special case for create screen layout (hides bottom nav)
        const bottomNav = document.querySelector('.bottom-nav');
        if (screenId === 'create' || screenId === 'thought-view') {
            bottomNav.style.transform = 'translateY(100%)';
            bottomNav.style.opacity = '0';
        } else {
            bottomNav.style.transform = 'translateY(0)';
            bottomNav.style.opacity = '1';
        }

        // Deactivate all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Activate target screen
        document.getElementById(`screen-${screenId}`).classList.add('active');

        // Update nav highlights for main tabs
        const mainScreens = ['home', 'create', 'spaces', 'notifications', 'profile'];
        if (mainScreens.includes(screenId)) {
            // Bottom Nav
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
            // Sidebar Nav
            document.querySelectorAll('.sidebar-item').forEach(item => item.classList.remove('active'));
            
            const navMap = { 'home': 0, 'spaces': 1, 'notifications': 2, 'profile': 3 };
            const sidebarMap = { 'home': 0, 'create': 1, 'spaces': 2, 'notifications': 3, 'profile': 4 };
            
            const navItems = document.querySelectorAll('.nav-item');
            if (navMap[screenId] !== undefined && navItems[navMap[screenId]]) {
                navItems[navMap[screenId]].classList.add('active');
            }
            
            const sidebarItems = document.querySelectorAll('.sidebar-item');
            if (sidebarMap[screenId] !== undefined && sidebarItems[sidebarMap[screenId]]) {
                sidebarItems[sidebarMap[screenId]].classList.add('active');
            }
        }

        this.currentScreen = screenId;
    },

    insertPrompt: function(text) {
        const input = document.querySelector('.main-input');
        input.value += text;
        input.focus();
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Nav transition style added via JS so it applies smoothly
    const bottomNav = document.querySelector('.bottom-nav');
    bottomNav.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease';
});
