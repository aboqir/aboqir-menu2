// PWA Helper Functions
// Provides install prompt and update notifications

class PWAHelper {
    constructor() {
        this.deferredPrompt = null;
        this.setupInstallPrompt();
        this.setupUpdateListener();
        this.setupOfflineDetection();
    }

    // Setup Install Prompt
    setupInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event for later use
            this.deferredPrompt = e;
            
            // Show install button/banner
            this.showInstallPrompt();
        });

        window.addEventListener('appinstalled', () => {
            console.log('✅ App installed successfully');
            this.deferredPrompt = null;
            this.hideInstallPrompt();
        });
    }

    // Setup Service Worker Update Listener
    setupUpdateListener() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.addEventListener('controller', () => {
                // New service worker took over
                this.showUpdateNotification();
            });

            navigator.serviceWorker.ready.then(registration => {
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'activated') {
                            this.showUpdateNotification();
                        }
                    });
                });
            });
        }
    }

    // Show Install Prompt
    showInstallPrompt() {
        let installPrompt = document.getElementById('install-prompt');
        if (!installPrompt) {
            installPrompt = this.createInstallPrompt();
            document.body.appendChild(installPrompt);
        }
        installPrompt.style.display = 'flex';
    }

    // Hide Install Prompt
    hideInstallPrompt() {
        const installPrompt = document.getElementById('install-prompt');
        if (installPrompt) {
            installPrompt.style.display = 'none';
        }
    }

    // Create Install Prompt Element
    createInstallPrompt() {
        const prompt = document.createElement('div');
        prompt.id = 'install-prompt';
        prompt.className = 'install-prompt';
        prompt.innerHTML = `
            <div class="install-prompt-content">
                <div class="install-prompt-header">
                    <h3>تثبيت التطبيق</h3>
                    <button class="install-prompt-close" onclick="pwaHelper.closeInstallPrompt()">✕</button>
                </div>
                <p>ثبّت المنيو على جهازك للوصول السريع</p>
                <button class="install-btn" id="install-btn">تثبيت الآن</button>
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .install-prompt {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, #ff6b00, #ff8c00);
                border-radius: 12px;
                padding: 16px;
                box-shadow: 0 4px 20px rgba(255, 107, 0, 0.4);
                z-index: 9999;
                display: none;
                max-width: 320px;
                direction: rtl;
                font-family: 'Cairo', sans-serif;
            }

            .install-prompt-content {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }

            .install-prompt-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
            }

            .install-prompt-header h3 {
                margin: 0;
                color: white;
                font-size: 16px;
                font-weight: 600;
            }

            .install-prompt-close {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 28px;
                height: 28px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 18px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }

            .install-prompt-close:hover {
                background: rgba(255, 255, 255, 0.3);
            }

            .install-prompt p {
                margin: 0;
                color: rgba(255, 255, 255, 0.9);
                font-size: 14px;
            }

            .install-btn {
                background: white;
                color: #ff6b00;
                border: none;
                padding: 10px 16px;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 14px;
                font-family: 'Cairo', sans-serif;
            }

            .install-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            @media (max-width: 640px) {
                .install-prompt {
                    bottom: 10px;
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);

        document.getElementById('install-btn')?.addEventListener('click', () => {
            if (this.deferredPrompt) {
                this.deferredPrompt.prompt();
                this.deferredPrompt.userChoice.then(choiceResult => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                    } else {
                        console.log('User dismissed the install prompt');
                    }
                    this.deferredPrompt = null;
                });
            }
        });

        return prompt;
    }

    // Close Install Prompt
    closeInstallPrompt() {
        this.hideInstallPrompt();
        this.deferredPrompt = null;
    }

    // Show Update Notification
    showUpdateNotification() {
        const notification = document.createElement('div');
        notification.className = 'update-notification';
        notification.innerHTML = `
            <div class="update-notification-content">
                <p>تم تحديث التطبيق ✨</p>
                <button class="update-btn" onclick="location.reload()">إعادة تحميل</button>
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .update-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #00ffff, #0099ff);
                border-radius: 12px;
                padding: 16px;
                box-shadow: 0 4px 20px rgba(0, 255, 255, 0.4);
                z-index: 9998;
                max-width: 320px;
                direction: rtl;
                font-family: 'Cairo', sans-serif;
                animation: slideIn 0.3s ease;
            }

            @keyframes slideIn {
                from {
                    transform: translateY(-100%);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }

            .update-notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 12px;
            }

            .update-notification p {
                margin: 0;
                color: white;
                font-size: 14px;
                font-weight: 500;
            }

            .update-btn {
                background: white;
                color: #0099ff;
                border: none;
                padding: 6px 12px;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 12px;
                font-family: 'Cairo', sans-serif;
                white-space: nowrap;
            }

            .update-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }

            @media (max-width: 640px) {
                .update-notification {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(notification);

        // Auto remove after 8 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 8000);
    }

    // Setup Offline Detection
    setupOfflineDetection() {
        window.addEventListener('offline', () => {
            console.log('⚠️ Went offline');
            this.showOfflineIndicator();
        });

        window.addEventListener('online', () => {
            console.log('✅ Back online');
            this.hideOfflineIndicator();
        });
    }

    // Show Offline Indicator
    showOfflineIndicator() {
        let indicator = document.getElementById('offline-indicator');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.id = 'offline-indicator';
            indicator.className = 'offline-indicator';
            indicator.innerHTML = `
                <i class="fas fa-wifi"></i> وضع بدون إنترنت
            `;

            const style = document.createElement('style');
            style.textContent = `
                .offline-indicator {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    background: #ff6b00;
                    color: white;
                    padding: 12px;
                    text-align: center;
                    font-family: 'Cairo', sans-serif;
                    font-size: 14px;
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                }

                .offline-indicator i {
                    animation: blink 1s infinite;
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(indicator);
        }
        indicator.style.display = 'flex';
    }

    // Hide Offline Indicator
    hideOfflineIndicator() {
        const indicator = document.getElementById('offline-indicator');
        if (indicator) {
            indicator.style.display = 'none';
        }
    }

    // Check if app is installed
    isAppInstalled() {
        return window.matchMedia('(display-mode: standalone)').matches ||
               navigator.standalone === true;
    }

    // Get app info
    getAppInfo() {
        return {
            isInstalled: this.isAppInstalled(),
            isOnline: navigator.onLine,
            supportsServiceWorker: 'serviceWorker' in navigator,
            supportsPWA: 'serviceWorker' in navigator && 'PushManager' in window
        };
    }
}

// Initialize PWA Helper
const pwaHelper = new PWAHelper();

console.log('🚀 PWA Helper initialized:', pwaHelper.getAppInfo());
