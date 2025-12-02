// TorrentStream Pro - Main JavaScript File

// Global variables
let currentTorrent = null;
let isPlaying = false;
let player = null;
let bandwidthChart = null;
let networkApp = null;

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    initializeAnimations();
    initializeNetworkVisualization();
    initializeBandwidthChart();
    initializePlayerControls();
    initializeDragAndDrop();
    startRealTimeUpdates();
    
    // Initialize text splitting animation
    if (typeof Splitting !== 'undefined') {
        Splitting();
        animateHeroText();
    }
}

// Initialize hero text animations
function initializeAnimations() {
    // Animate navigation on scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const nav = document.querySelector('nav');
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;
    });

    // Animate torrent cards on hover
    const torrentCards = document.querySelectorAll('.torrent-card');
    torrentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.02,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Animate hero text with splitting
function animateHeroText() {
    const heroText = document.querySelector('[data-splitting]');
    if (heroText) {
        const chars = heroText.querySelectorAll('.char');
        anime({
            targets: chars,
            opacity: [0, 1],
            translateY: [50, 0],
            delay: anime.stagger(50),
            duration: 800,
            easing: 'easeOutExpo'
        });
    }
}

// Initialize network visualization with Pixi.js
function initializeNetworkVisualization() {
    const canvas = document.getElementById('networkCanvas');
    if (!canvas) return;

    const app = new PIXI.Application({
        view: canvas,
        width: window.innerWidth,
        height: 384,
        transparent: true,
        antialias: true
    });

    networkApp = app;

    // Create network nodes
    const nodes = [];
    const connections = [];
    
    // Create central server node
    const serverNode = new PIXI.Graphics();
    serverNode.beginFill(0x2563eb);
    serverNode.drawCircle(0, 0, 8);
    serverNode.endFill();
    serverNode.x = app.screen.width / 2;
    serverNode.y = app.screen.height / 2;
    app.stage.addChild(serverNode);
    nodes.push(serverNode);

    // Create peer nodes
    for (let i = 0; i < 12; i++) {
        const peerNode = new PIXI.Graphics();
        peerNode.beginFill(0x06b6d4);
        peerNode.drawCircle(0, 0, 4);
        peerNode.endFill();
        
        const angle = (i / 12) * Math.PI * 2;
        const radius = 100 + Math.random() * 50;
        peerNode.x = serverNode.x + Math.cos(angle) * radius;
        peerNode.y = serverNode.y + Math.sin(angle) * radius;
        
        app.stage.addChild(peerNode);
        nodes.push(peerNode);
        
        // Create connection line
        const connection = new PIXI.Graphics();
        connection.lineStyle(1, 0x06b6d4, 0.3);
        connection.moveTo(serverNode.x, serverNode.y);
        connection.lineTo(peerNode.x, peerNode.y);
        app.stage.addChild(connection);
        connections.push(connection);
    }

    // Animate nodes
    app.ticker.add(() => {
        nodes.forEach((node, index) => {
            if (index > 0) { // Don't animate server node
                node.alpha = 0.5 + Math.sin(Date.now() * 0.001 + index) * 0.5;
            }
        });
        
        connections.forEach((connection, index) => {
            connection.alpha = 0.2 + Math.sin(Date.now() * 0.002 + index) * 0.3;
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        app.renderer.resize(window.innerWidth, 384);
    });
}

// Initialize bandwidth chart
function initializeBandwidthChart() {
    const chartElement = document.getElementById('bandwidthChart');
    if (!chartElement) return;

    bandwidthChart = echarts.init(chartElement);
    
    const option = {
        backgroundColor: 'transparent',
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: [],
            axisLine: { lineStyle: { color: '#475569' } },
            axisLabel: { color: '#94a3b8' }
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#475569' } },
            axisLabel: { color: '#94a3b8' },
            splitLine: { lineStyle: { color: '#374151' } }
        },
        series: [
            {
                name: 'تحميل',
                type: 'line',
                data: [],
                smooth: true,
                lineStyle: { color: '#2563eb', width: 2 },
                areaStyle: { color: 'rgba(37, 99, 235, 0.1)' },
                symbol: 'none'
            },
            {
                name: 'رفع',
                type: 'line',
                data: [],
                smooth: true,
                lineStyle: { color: '#f59e0b', width: 2 },
                areaStyle: { color: 'rgba(245, 158, 11, 0.1)' },
                symbol: 'none'
            }
        ],
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(26, 31, 46, 0.9)',
            borderColor: '#475569',
            textStyle: { color: '#f8fafc' }
        }
    };
    
    bandwidthChart.setOption(option);
    
    // Generate initial data
    const times = [];
    const downloadData = [];
    const uploadData = [];
    const now = new Date();
    
    for (let i = 29; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 1000);
        times.push(time.toLocaleTimeString());
        downloadData.push((Math.random() * 5 + 1).toFixed(1));
        uploadData.push((Math.random() * 2 + 0.5).toFixed(1));
    }
    
    bandwidthChart.setOption({
        xAxis: { data: times },
        series: [
            { data: downloadData },
            { data: uploadData }
        ]
    });
}

// Initialize player controls
function initializePlayerControls() {
    const videoPlayer = document.getElementById('videoPlayer');
    const playerControls = document.getElementById('playerControls');
    
    if (!videoPlayer || !playerControls) return;

    // Show controls on hover
    videoPlayer.addEventListener('mouseenter', () => {
        playerControls.style.opacity = '1';
    });
    
    videoPlayer.addEventListener('mouseleave', () => {
        if (!isPlaying) {
            playerControls.style.opacity = '0';
        }
    });

    // Initialize seek bar
    const seekBar = document.getElementById('seekBar');
    if (seekBar) {
        seekBar.addEventListener('input', function() {
            // Simulate seeking
            updateTimeDisplay(this.value, 100);
        });
    }

    // Initialize volume control
    const volumeBar = document.getElementById('volumeBar');
    if (volumeBar) {
        volumeBar.addEventListener('input', function() {
            // Simulate volume change
            console.log('Volume:', this.value);
        });
    }
}

// Initialize drag and drop functionality
function initializeDragAndDrop() {
    const dropArea = document.getElementById('dropArea');
    if (!dropArea) return;

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, unhighlight, false);
    });

    function highlight() {
        dropArea.classList.add('border-blue-500', 'bg-blue-500', 'bg-opacity-10');
    }

    function unhighlight() {
        dropArea.classList.remove('border-blue-500', 'bg-blue-500', 'bg-opacity-10');
    }

    dropArea.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        
        if (files.length > 0) {
            const file = files[0];
            if (file.name.endsWith('.torrent')) {
                handleTorrentFile(file);
            } else {
                showNotification('يرجى اختيار ملف تورنت صالح', 'error');
            }
        }
    }
}

// Start real-time updates
function startRealTimeUpdates() {
    // Update bandwidth chart every second
    setInterval(updateBandwidthChart, 1000);
    
    // Update statistics every 2 seconds
    setInterval(updateStatistics, 2000);
    
    // Update torrent progress every 3 seconds
    setInterval(updateTorrentProgress, 3000);
}

// Update bandwidth chart with new data
function updateBandwidthChart() {
    if (!bandwidthChart) return;

    const option = bandwidthChart.getOption();
    const times = option.xAxis[0].data;
    const downloadData = option.series[0].data;
    const uploadData = option.series[1].data;
    
    // Remove oldest data point
    times.shift();
    downloadData.shift();
    uploadData.shift();
    
    // Add new data point
    const now = new Date();
    times.push(now.toLocaleTimeString());
    downloadData.push((Math.random() * 5 + 1).toFixed(1));
    uploadData.push((Math.random() * 2 + 0.5).toFixed(1));
    
    bandwidthChart.setOption({
        xAxis: { data: times },
        series: [
            { data: downloadData },
            { data: uploadData }
        ]
    });
}

// Update statistics display
function updateStatistics() {
    const stats = {
        downloadSpeed: (Math.random() * 3 + 1).toFixed(1),
        uploadSpeed: (Math.random() * 1.5 + 0.5).toFixed(1),
        peersConnected: Math.floor(Math.random() * 20 + 5),
        completion: Math.floor(Math.random() * 30 + 70)
    };
    
    // Update display elements
    Object.keys(stats).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.textContent = stats[key];
        }
    });
}

// Update torrent progress
function updateTorrentProgress() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const currentWidth = parseInt(bar.style.width) || 0;
        if (currentWidth < 100) {
            const newWidth = Math.min(currentWidth + Math.random() * 2, 100);
            bar.style.width = newWidth + '%';
            
            // Update percentage display
            const card = bar.closest('.torrent-card');
            const percentSpan = card.querySelector('.text-green-400, .text-orange-400, .text-blue-400');
            if (percentSpan) {
                percentSpan.textContent = Math.floor(newWidth) + '%';
                
                // Update color based on progress
                percentSpan.className = newWidth >= 90 ? 'text-xs text-green-400' : 
                                      newWidth >= 50 ? 'text-xs text-orange-400' : 
                                      'text-xs text-blue-400';
            }
        }
    });
}

// Player control functions
function playDemoVideo() {
    const videoPlayer = document.getElementById('videoPlayer');
    const playerControls = document.getElementById('playerControls');
    
    // Simulate video loading
    videoPlayer.innerHTML = `
        <div class="absolute inset-0 flex items-center justify-center bg-black">
            <div class="text-center">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p class="text-white">جاري تحميل الفيديو...</p>
                <p class="text-sm text-gray-400 mt-2">البث المباشر أثناء التنزيل</p>
            </div>
        </div>
    `;
    
    // Show controls
    playerControls.style.opacity = '1';
    
    // Simulate video loading completion
    setTimeout(() => {
        videoPlayer.innerHTML = `
            <div class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-900 to-purple-900">
                <div class="text-center">
                    <div class="text-6xl mb-4">🎬</div>
                    <h3 class="text-2xl font-bold mb-2">Inception</h3>
                    <p class="text-gray-300">بث مباشر أثناء التنزيل • 85% مكتمل</p>
                    <div class="mt-4 flex items-center justify-center space-x-2">
                        <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span class="text-sm text-green-400">متصل • 8/12 أقران</span>
                    </div>
                </div>
            </div>
        `;
        isPlaying = true;
        startProgressSimulation();
    }, 2000);
}

function startProgressSimulation() {
    const seekBar = document.getElementById('seekBar');
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += 0.5;
        if (seekBar) {
            seekBar.value = progress;
            updateTimeDisplay(progress, 100);
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            isPlaying = false;
        }
    }, 1000);
}

function updateTimeDisplay(current, total) {
    const timeDisplay = document.getElementById('timeDisplay');
    if (timeDisplay) {
        const currentTime = formatTime(current * total / 100);
        const totalTime = formatTime(total);
        timeDisplay.textContent = `${currentTime} / ${totalTime}`;
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function togglePlay() {
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    
    if (isPlaying) {
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
        isPlaying = false;
    } else {
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        isPlaying = true;
    }
}

function toggleMute() {
    const volumeIcon = document.getElementById('volumeIcon');
    // Toggle mute state (visual feedback)
    volumeIcon.style.opacity = volumeIcon.style.opacity === '0.5' ? '1' : '0.5';
}

function toggleFullscreen() {
    const videoPlayer = document.getElementById('videoPlayer');
    if (videoPlayer) {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            videoPlayer.requestFullscreen();
        }
    }
}

// Torrent management functions
function selectTorrent(torrentId) {
    currentTorrent = torrentId;
    
    // Highlight selected torrent
    const torrentCards = document.querySelectorAll('.torrent-card');
    torrentCards.forEach(card => {
        card.classList.remove('ring-2', 'ring-blue-500');
    });
    
    event.currentTarget.classList.add('ring-2', 'ring-blue-500');
    
    // Update torrent info panel
    updateTorrentInfo(torrentId);
    
    showNotification(`تم اختيار التورنت: ${torrentId}`, 'success');
}

function updateTorrentInfo(torrentId) {
    const torrentData = {
        'movie1': { name: 'Inception.2010.1080p', progress: 85, speed: 2.1, peers: 8 },
        'series1': { name: 'Breaking.Bad.S01', progress: 45, speed: 1.8, peers: 12 },
        'music1': { name: 'Album.Collection', progress: 92, speed: 3.2, peers: 6 }
    };
    
    const data = torrentData[torrentId] || torrentData['movie1'];
    
    // Update info display
    document.getElementById('downloadSpeed').textContent = data.speed;
    document.getElementById('uploadSpeed').textContent = (data.speed * 0.3).toFixed(1);
    document.getElementById('peersConnected').textContent = data.peers;
    document.getElementById('completion').textContent = data.progress;
}

function playMedia(mediaId) {
    showNotification(`جاري تشغيل: ${mediaId}`, 'info');
    playDemoVideo();
}

// Modal functions
function showUploadDialog() {
    const modal = document.getElementById('uploadModal');
    if (modal) {
        modal.classList.remove('hidden');
        
        // Animate modal appearance
        anime({
            targets: modal.querySelector('.glass-panel'),
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
}

function closeUploadDialog() {
    const modal = document.getElementById('uploadModal');
    if (modal) {
        anime({
            targets: modal.querySelector('.glass-panel'),
            scale: [1, 0.8],
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuad',
            complete: () => {
                modal.classList.add('hidden');
            }
        });
    }
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file && file.name.endsWith('.torrent')) {
        handleTorrentFile(file);
    } else {
        showNotification('يرجى اختيار ملف تورنت صالح', 'error');
    }
}

function handleTorrentFile(file) {
    showNotification(`تم اختيار ملف: ${file.name}`, 'success');
    // Here you would normally process the torrent file
    setTimeout(() => {
        closeUploadDialog();
        showNotification('تمت إضافة التورنت بنجاح', 'success');
    }, 1000);
}

function addTorrent() {
    const magnetLink = document.getElementById('magnetLink').value;
    if (magnetLink && magnetLink.startsWith('magnet:')) {
        showNotification('تمت إضافة الرابط المغناطيسي', 'success');
        closeUploadDialog();
    } else {
        showNotification('يرجى إدخال رابط مغناطيسي صالح', 'error');
    }
}

function showDemoPlayer() {
    playDemoVideo();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    const colors = {
        success: 'bg-green-600',
        error: 'bg-red-600',
        info: 'bg-blue-600',
        warning: 'bg-yellow-600'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    notification.innerHTML = `
        <div class="flex items-center">
            <span class="mr-2">${getNotificationIcon(type)}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✓',
        error: '✗',
        info: 'ℹ',
        warning: '⚠'
    };
    return icons[type] || icons.info;
}

// Utility functions
function showUploadDialog() {
    const modal = document.getElementById('uploadModal');
    if (modal) {
        modal.classList.remove('hidden');
        
        // Animate modal appearance
        anime({
            targets: modal.querySelector('.glass-panel'),
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuad'
        });
    }
}

function closeUploadDialog() {
    const modal = document.getElementById('uploadModal');
    if (modal) {
        anime({
            targets: modal.querySelector('.glass-panel'),
            scale: [1, 0.8],
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuad',
            complete: () => {
                modal.classList.add('hidden');
            }
        });
    }
}

// Handle window resize for responsive charts
window.addEventListener('resize', function() {
    if (bandwidthChart) {
        bandwidthChart.resize();
    }
    
    if (networkApp) {
        networkApp.renderer.resize(window.innerWidth, 384);
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    
    switch(e.key) {
        case ' ':
            e.preventDefault();
            togglePlay();
            break;
        case 'f':
        case 'F11':
            e.preventDefault();
            toggleFullscreen();
            break;
        case 'm':
            toggleMute();
            break;
        case 'u':
            showUploadDialog();
            break;
    }
});

// Export functions for global access
window.TorrentStream = {
    selectTorrent,
    playMedia,
    togglePlay,
    toggleMute,
    toggleFullscreen,
    showUploadDialog,
    closeUploadDialog,
    addTorrent,
    handleFileSelect,
    playDemoVideo
};