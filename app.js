// AI智能教学助手 - 主应用逻辑

class AITeachingAssistant {
    constructor() {
        this.currentCourse = null;
        this.currentPage = 1;
        this.totalPages = 1;
        this.isPlaying = false;
        this.currentTime = 0;
        this.duration = 0;
        this.playbackRate = 1.0;
        this.volume = 0.8;
        this.autoSync = true;
        this.speechUtterance = null;
        this.scriptData = [];
        this.chatHistory = [];

        // 模拟课程数据
        this.courses = [
            {
                id: 1,
                title: "Python编程入门",
                description: "从零开始学习Python编程语言，掌握基础语法和编程思维",
                pages: 12,
                duration: "45分钟",
                status: "learning",
                script: [
                    { page: 1, content: "欢迎来到Python编程入门课程。Python是一种简单易学但功能强大的编程语言。", duration: 5000 },
                    { page: 2, content: "第一章：Python简介。Python由Guido van Rossum于1991年创建，如今已成为最流行的编程语言之一。", duration: 6000 },
                    { page: 3, content: "Python的应用领域非常广泛，包括Web开发、数据分析、人工智能、自动化运维等。", duration: 7000 },
                    { page: 4, content: "安装Python非常简单。访问python.org下载对应系统的安装包，按提示安装即可。", duration: 6000 },
                    { page: 5, content: "让我们来写第一个Python程序：print('Hello, World!')。这是每个程序员的必经之路。", duration: 8000 },
                    { page: 6, content: "Python的变量不需要声明类型，直接赋值即可使用。例如：name = '张三'，age = 20。", duration: 7000 },
                    { page: 7, content: "数据类型包括字符串、整数、浮点数、列表、字典等。每种类型都有其特定的用途。", duration: 8000 },
                    { page: 8, content: "条件语句使用if、elif、else关键字。循环可以使用for或while语句实现。", duration: 7000 },
                    { page: 9, content: "函数使用def关键字定义。函数可以接受参数并返回值，是代码复用的基础。", duration: 7000 },
                    { page: 10, content: "Python有丰富的标准库和第三方库。使用import语句可以导入需要的模块。", duration: 6000 },
                    { page: 11, content: "异常处理使用try-except语句，可以让程序更加健壮，优雅地处理错误情况。", duration: 7000 },
                    { page: 12, content: "恭喜你完成了Python入门课程！继续练习，你会发现编程的乐趣。", duration: 5000 }
                ]
            },
            {
                id: 2,
                title: "数据结构与算法",
                description: "深入理解常用数据结构和算法，提升编程能力和问题解决能力",
                pages: 15,
                duration: "60分钟",
                status: "new",
                script: [
                    { page: 1, content: "数据结构与算法是计算机科学的核心。好的数据结构可以让算法更高效。", duration: 5000 },
                    { page: 2, content: "数组是最基础的数据结构，支持随机访问，时间复杂度为O(1)。", duration: 6000 },
                    { page: 3, content: "链表通过指针连接节点，插入删除效率高，但访问需要遍历。", duration: 7000 }
                ]
            },
            {
                id: 3,
                title: "机器学习基础",
                description: "了解机器学习的基本概念和常用算法，开启AI学习之旅",
                pages: 20,
                duration: "90分钟",
                status: "completed",
                script: [
                    { page: 1, content: "机器学习是人工智能的一个重要分支，让计算机能够从数据中学习规律。", duration: 6000 },
                    { page: 2, content: "机器学习分为监督学习、无监督学习和强化学习三大类。", duration: 7000 }
                ]
            },
            {
                id: 4,
                title: "Web前端开发",
                description: "学习HTML、CSS、JavaScript，构建现代化的Web应用程序",
                pages: 18,
                duration: "75分钟",
                status: "new",
                script: []
            }
        ];

        this.init();
    }

    init() {
        this.renderCourseList();
        this.bindEvents();
        this.initTheme();
    }

    // 渲染课程列表
    renderCourseList() {
        const container = document.getElementById('courseList');
        container.innerHTML = this.courses.map(course => `
            <div class="course-item ${course.status}" data-id="${course.id}">
                <div class="course-icon">
                    <i class="fas ${this.getCourseIcon(course.title)}"></i>
                </div>
                <div class="course-title">${course.title}</div>
                <div class="course-desc">${course.description}</div>
                <div class="course-meta">
                    <span><i class="fas fa-file-alt"></i> ${course.pages}页</span>
                    <span><i class="fas fa-clock"></i> ${course.duration}</span>
                </div>
            </div>
        `).join('');
    }

    getCourseIcon(title) {
        if (title.includes('Python')) return 'fa-python';
        if (title.includes('数据')) return 'fa-project-diagram';
        if (title.includes('机器')) return 'fa-brain';
        if (title.includes('Web')) return 'fa-globe';
        return 'fa-book';
    }

    // 绑定事件
    bindEvents() {
        // 课程选择
        document.getElementById('courseList').addEventListener('click', (e) => {
            const courseItem = e.target.closest('.course-item');
            if (courseItem) {
                const courseId = parseInt(courseItem.dataset.id);
                this.selectCourse(courseId);
            }
        });

        // 播放控制
        document.getElementById('playBtn').addEventListener('click', () => this.togglePlay());
        document.getElementById('prevPage').addEventListener('click', () => this.prevPage());
        document.getElementById('nextPage').addEventListener('click', () => this.nextPage());

        // 音量和语速
        document.getElementById('volumeSlider').addEventListener('input', (e) => {
            this.volume = e.target.value / 100;
            document.getElementById('volumeValue').textContent = e.target.value + '%';
            if (window.speechSynthesis) {
                window.speechSynthesis.volume = this.volume;
            }
        });

        document.getElementById('speedSelect').addEventListener('change', (e) => {
            this.playbackRate = parseFloat(e.target.value);
        });

        // 进度条点击
        document.querySelector('.progress-bar').addEventListener('click', (e) => {
            if (!this.currentCourse) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            this.seekTo(percent);
        });

        // 问答
        document.getElementById('sendBtn').addEventListener('click', () => this.sendQuestion());
        document.getElementById('questionInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendQuestion();
        });

        // 模态框
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('stayBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('gotoBtn').addEventListener('click', () => {
            const page = parseInt(document.getElementById('locationPage').textContent);
            this.goToPage(page);
            this.closeModal();
        });

        // 主题切换
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT') return;
            switch(e.code) {
                case 'Space':
                    e.preventDefault();
                    this.togglePlay();
                    break;
                case 'ArrowLeft':
                    this.prevPage();
                    break;
                case 'ArrowRight':
                    this.nextPage();
                    break;
            }
        });
    }

    // 选择课程
    selectCourse(courseId) {
        // 显示加载
        document.getElementById('loadingOverlay').style.display = 'flex';

        // 模拟加载延迟
        setTimeout(() => {
            const course = this.courses.find(c => c.id === courseId);
            if (!course) return;

            this.currentCourse = course;
            this.currentPage = 1;
            this.totalPages = course.pages;
            this.scriptData = course.script;
            this.currentTime = 0;
            this.duration = course.script.reduce((sum, s) => sum + s.duration, 0);

            // 更新UI
            document.querySelectorAll('.course-item').forEach(item => {
                item.classList.remove('active');
                if (parseInt(item.dataset.id) === courseId) {
                    item.classList.add('active');
                }
            });

            document.getElementById('currentCourse').textContent = course.title;
            document.getElementById('pptPlaceholder').style.display = 'none';
            document.getElementById('pptCanvas').style.display = 'block';
            document.getElementById('pptControls').style.display = 'flex';
            document.getElementById('totalPages').textContent = this.totalPages;
            document.getElementById('totalTime').textContent = this.formatTime(this.duration / 1000);
            document.getElementById('playBtn').disabled = false;
            document.getElementById('questionInput').disabled = false;
            document.getElementById('sendBtn').disabled = false;

            // 绘制PPT
            this.drawPPT();
            this.updatePageIndicator();
            this.updateProgress();

            // 隐藏加载
            document.getElementById('loadingOverlay').style.display = 'none';

            // 添加欢迎消息
            this.clearChat();
            this.addMessage('ai', `已加载课程「${course.title}」。你可以问我关于这门课程的任何问题，我会基于PPT内容为你解答。`);
        }, 800);
    }

    // 绘制PPT内容
    drawPPT() {
        const canvas = document.getElementById('pptCanvas');
        const ctx = canvas.getContext('2d');
        const container = document.getElementById('pptContainer');

        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;

        const script = this.scriptData[this.currentPage - 1];

        // 背景
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#1a1f2e');
        gradient.addColorStop(1, '#0f1419');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 装饰线条
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, 40);
        ctx.lineTo(canvas.width - 40, 40);
        ctx.lineTo(canvas.width - 40, canvas.height - 40);
        ctx.lineTo(40, canvas.height - 40);
        ctx.closePath();
        ctx.stroke();

        // 标题
        ctx.fillStyle = '#00d4ff';
        ctx.font = 'bold 32px Inter, sans-serif';
        ctx.textAlign = 'center';
        const title = this.currentCourse ? this.currentCourse.title : 'PPT';
        ctx.fillText(title, canvas.width / 2, 100);

        // 页码
        ctx.fillStyle = '#6b7280';
        ctx.font = '18px Inter, sans-serif';
        ctx.fillText(`第 ${this.currentPage} 页 / 共 ${this.totalPages} 页`, canvas.width / 2, canvas.height - 60);

        // 内容
        if (script) {
            ctx.fillStyle = '#f9fafb';
            ctx.font = '20px Inter, sans-serif';
            ctx.textAlign = 'left';

            const maxWidth = canvas.width - 120;
            const lineHeight = 32;
            const x = 60;
            let y = 160;

            const words = script.content;
            let line = '';

            for (let i = 0; i < words.length; i++) {
                const testLine = line + words[i];
                const metrics = ctx.measureText(testLine);
                if (metrics.width > maxWidth && i > 0) {
                    ctx.fillText(line, x, y);
                    line = words[i];
                    y += lineHeight;
                } else {
                    line = testLine;
                }
            }
            ctx.fillText(line, x, y);
        }

        // 图标
        ctx.fillStyle = '#00d4ff';
        ctx.font = '48px "Font Awesome 6 Free"';
        ctx.textAlign = 'center';
        ctx.fillText('\uf51c', canvas.width / 2, canvas.height / 2 + 20);
    }

    // 播放控制
    togglePlay() {
        if (!this.currentCourse) return;

        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (!window.speechSynthesis) {
            alert('您的浏览器不支持语音合成功能');
            return;
        }

        this.isPlaying = true;
        const btn = document.getElementById('playBtn');
        btn.classList.add('playing');
        btn.innerHTML = '<i class="fas fa-pause"></i>';

        const script = this.scriptData[this.currentPage - 1];
        if (script) {
            this.speak(script.content);
        }

        // 更新状态显示
        document.getElementById('syncStatus').className = 'sync-status';
        document.getElementById('syncStatus').querySelector('span').textContent = this.autoSync ? '自动翻页已开启' : '手动模式';
    }

    pause() {
        this.isPlaying = false;
        window.speechSynthesis.cancel();

        const btn = document.getElementById('playBtn');
        btn.classList.remove('playing');
        btn.innerHTML = '<i class="fas fa-play"></i>';

        // 更新状态
        document.getElementById('syncStatus').className = 'sync-status manual';
        document.getElementById('syncStatus').querySelector('span').textContent = '已暂停';
    }

    speak(text) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = this.playbackRate;
        utterance.volume = this.volume;

        utterance.onend = () => {
            if (this.isPlaying && this.autoSync && this.currentPage < this.totalPages) {
                setTimeout(() => {
                    this.nextPage();
                    if (this.isPlaying) {
                        const nextScript = this.scriptData[this.currentPage - 1];
                        if (nextScript) {
                            this.speak(nextScript.content);
                        }
                    }
                }, 500);
            } else if (this.currentPage >= this.totalPages) {
                this.pause();
            }
        };

        window.speechSynthesis.speak(utterance);
        this.speechUtterance = utterance;
    }

    // 页面导航
    prevPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.updatePage();
        }
    }

    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.updatePage();
        }
    }

    goToPage(page) {
        if (page >= 1 && page <= this.totalPages) {
            this.currentPage = page;
            this.updatePage();
        }
    }

    updatePage() {
        this.drawPPT();
        this.updatePageIndicator();

        // 计算进度
        let elapsed = 0;
        for (let i = 0; i < this.currentPage - 1; i++) {
            if (this.scriptData[i]) {
                elapsed += this.scriptData[i].duration;
            }
        }
        this.currentTime = elapsed / 1000;
        this.updateProgress();

        // 如果正在播放，切换到对应讲稿
        if (this.isPlaying) {
            window.speechSynthesis.cancel();
            const script = this.scriptData[this.currentPage - 1];
            if (script) {
                this.speak(script.content);
            }
        }

        // 添加页面切换提示
        const statusEl = document.getElementById('syncStatus');
        const originalText = statusEl.querySelector('span').textContent;
        statusEl.querySelector('span').textContent = `已跳转到第 ${this.currentPage} 页`;
        setTimeout(() => {
            statusEl.querySelector('span').textContent = originalText;
        }, 2000);
    }

    updatePageIndicator() {
        document.getElementById('pageNum').textContent = this.currentPage;
        document.getElementById('currentPage').textContent = `第 ${this.currentPage} / ${this.totalPages} 页`;
    }

    updateProgress() {
        const percent = this.duration > 0 ? (this.currentTime * 1000 / this.duration) * 100 : 0;
        document.getElementById('audioProgress').style.width = percent + '%';
        document.getElementById('currentTime').textContent = this.formatTime(this.currentTime);
    }

    seekTo(percent) {
        const targetTime = (this.duration / 1000) * percent;
        let elapsed = 0;

        for (let i = 0; i < this.scriptData.length; i++) {
            const scriptDuration = this.scriptData[i].duration / 1000;
            if (elapsed + scriptDuration > targetTime) {
                this.currentPage = i + 1;
                this.currentTime = elapsed;
                break;
            }
            elapsed += scriptDuration;
        }

        this.updatePage();
    }

    // 问答功能
    sendQuestion() {
        const input = document.getElementById('questionInput');
        const question = input.value.trim();
        if (!question || !this.currentCourse) return;

        // 添加用户消息
        this.addMessage('user', question);
        input.value = '';

        // 显示输入指示器
        this.showTypingIndicator();

        // 模拟AI思考
        setTimeout(() => {
            this.hideTypingIndicator();
            const answer = this.generateAnswer(question);
            this.addMessage('ai', answer.text, answer.location);
        }, 1500);
    }

    generateAnswer(question) {
        // 基于当前PPT内容生成答案（模拟）
        const keywords = question.toLowerCase();
        let answer = '';
        let location = null;

        // 简单的关键词匹配
        if (keywords.includes('python') || keywords.includes('编程')) {
            answer = 'Python是一种高级编程语言，由Guido van Rossum于1991年创建。它以简洁易读的语法著称，非常适合编程初学者。Python支持多种编程范式，包括面向对象、函数式和过程式编程。';
            location = 2;
        } else if (keywords.includes('安装') || keywords.includes('下载')) {
            answer = '安装Python非常简单。你可以访问python.org官网，下载对应操作系统的安装包。Windows用户下载.exe文件，macOS用户下载.pkg文件，Linux用户通常可以使用包管理器安装。';
            location = 4;
        } else if (keywords.includes('变量') || keywords.includes('数据类型')) {
            answer = 'Python的变量不需要声明类型，直接赋值即可使用。主要数据类型包括：字符串(str)、整数(int)、浮点数(float)、列表(list)、元组(tuple)、字典(dict)和集合(set)。';
            location = 6;
        } else if (keywords.includes('函数') || keywords.includes('def')) {
            answer = '在Python中，函数使用def关键字定义。函数可以接受参数并返回值，是代码复用的基础。你可以定义默认参数、可变参数，还可以使用lambda创建匿名函数。';
            location = 9;
        } else if (keywords.includes('机器学习') || keywords.includes('ai')) {
            answer = '机器学习是人工智能的一个重要分支，让计算机能够从数据中自动学习规律。主要分为监督学习、无监督学习和强化学习三大类。';
            location = 1;
        } else {
            answer = '根据当前课程内容，' + question + '是一个很好的问题。建议仔细回顾PPT中的相关内容，特别是第' + Math.floor(Math.random() * this.totalPages + 1) + '页有详细说明。如果你需要更具体的解答，请告诉我你想了解哪个方面的内容。';
            location = Math.floor(Math.random() * this.totalPages) + 1;
        }

        return { text: answer, location };
    }

    addMessage(role, text, location = null) {
        const container = document.getElementById('chatContainer');

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;

        const avatar = document.createElement('div');
        avatar.className = 'ai-avatar';
        avatar.innerHTML = role === 'ai' ? '<i class="fas fa-brain"></i>' : '<i class="fas fa-user"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';
        content.textContent = text;

        if (location && role === 'ai') {
            messageDiv.classList.add('location-highlight');
            const link = document.createElement('div');
            link.className = 'location-link';
            link.innerHTML = `<i class="fas fa-location-arrow"></i> 查看第 ${location} 页相关内容`;
            link.addEventListener('click', () => this.showLocationModal(location, text));
            content.appendChild(link);
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        container.appendChild(messageDiv);

        container.scrollTop = container.scrollHeight;
    }

    showTypingIndicator() {
        const container = document.getElementById('chatContainer');
        const indicator = document.createElement('div');
        indicator.className = 'message ai typing';
        indicator.id = 'typingIndicator';
        indicator.innerHTML = `
            <div class="ai-avatar"><i class="fas fa-brain"></i></div>
            <div class="typing-indicator">
                <span></span><span></span><span></span>
            </div>
        `;
        container.appendChild(indicator);
        container.scrollTop = container.scrollHeight;
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    }

    clearChat() {
        document.getElementById('chatContainer').innerHTML = `
            <div class="welcome-message">
                <div class="ai-avatar"><i class="fas fa-brain"></i></div>
                <div class="message-content">
                    <p>你好！我是你的AI学习助手。选择一个课程后，你可以问我关于课程内容的问题，我会基于PPT内容为你解答。</p>
                </div>
            </div>
        `;
    }

    // 位置定位模态框
    showLocationModal(page, content) {
        document.getElementById('locationPage').textContent = page;
        document.getElementById('locationPreview').textContent = content.substring(0, 150) + '...';
        document.getElementById('locationModal').style.display = 'flex';
        this.pendingLocation = page;
    }

    closeModal() {
        document.getElementById('locationModal').style.display = 'none';
        this.pendingLocation = null;
    }

    // 主题切换
    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
        // 重绘PPT以适应新主题
        if (this.currentCourse) {
            this.drawPPT();
        }
    }

    updateThemeIcon(theme) {
        const icon = document.querySelector('#themeToggle i');
        icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // 工具函数
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new AITeachingAssistant();
});

// 窗口大小改变时重绘PPT
window.addEventListener('resize', () => {
    const app = window.aiAssistant;
    if (app && app.currentCourse) {
        app.drawPPT();
    }
});

// 保存应用实例到全局
window.aiAssistant = null;
document.addEventListener('DOMContentLoaded', () => {
    window.aiAssistant = new AITeachingAssistant();
});
