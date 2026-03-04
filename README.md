# AI智能教学助手 v1.0

一个功能完善的AI智能教学系统，支持PPT智能讲解、语音控制、自动翻页和基于课程内容的智能问答。

## 功能特性

### 1. PPT智能讲解
- **课程列表管理**：展示所有可用课程，支持状态标识（未学、学习中、已完成）
- **课程选择**：点击课程即可开始学习
- **PPT展示**：Canvas绘制的PPT展示区域，支持页面切换

### 2. 语音播放控制
- **播放/暂停**：一键控制语音讲解播放
- **音量调节**：滑块控制音量大小（0-100%）
- **语速调整**：支持0.5x、0.75x、1.0x、1.25x、1.5x、2.0x多种语速
- **进度显示**：实时显示播放进度和当前时间

### 3. PPT自动翻页
- **语音同步**：根据讲稿段落自动同步翻页
- **平滑过渡**：页面切换时有视觉反馈
- **手动控制**：支持上一页/下一页按钮手动翻页

### 4. 手动翻页同步
- **讲稿定位**：手动翻页时自动定位到对应讲稿段落
- **续播支持**：翻页后可选择继续播放或暂停

### 5. 智能问答
- **文字对话**：输入问题，AI基于当前PPT内容回答
- **内容定位**：回答中标识相关内容所在PPT页面
- **快速跳转**：点击定位链接可跳转到对应PPT页面

### 6. 其他功能
- **深色/浅色主题**：支持一键切换主题
- **键盘快捷键**：
  - 空格键：播放/暂停
  - 左箭头：上一页
  - 右箭头：下一页
- **响应式设计**：适配不同屏幕尺寸

## 技术栈

- **前端**：HTML5、CSS3、JavaScript (ES6+)
- **UI框架**：Font Awesome图标库
- **字体**：Google Fonts (Inter)
- **语音合成**：Web Speech API

## 文件结构

```
ai-teaching-assistant/
├── index.html      # 主页面结构
├── styles.css      # 样式文件（深色/浅色主题）
├── app.js          # 应用逻辑
└── README.md       # 项目说明
```

## 使用方法

1. **启动应用**
   - 直接在浏览器中打开 `index.html` 文件
   - 或使用本地服务器（推荐）：
     ```bash
     # Python 3
     python -m http.server 8080
     # Node.js
     npx serve .
     ```

2. **选择课程**
   - 在左侧边栏查看课程列表
   - 点击课程卡片加载PPT

3. **播放语音讲解**
   - 点击播放按钮开始语音讲解
   - 使用音量滑块和语速选择器调整播放设置
   - 语音播放时会自动同步翻页

4. **手动翻页**
   - 使用PPT下方的左右箭头按钮
   - 或使用键盘左右箭头键
   - 手动翻页后语音会自动定位到对应段落

5. **智能问答**
   - 在右侧问答面板输入问题
   - AI会基于当前课程内容回答
   - 点击答案中的"查看第X页"可跳转到相关内容

6. **切换主题**
   - 点击顶部栏的月亮/太阳图标切换深色/浅色主题

## 浏览器兼容性

- Chrome/Edge 80+
- Firefox 75+
- Safari 14+

**注意**：语音合成功能需要浏览器支持 Web Speech API。

## 扩展开发

### 添加新课程

在 `app.js` 的 `courses` 数组中添加新课程对象：

```javascript
{
    id: 5,
    title: "新课程标题",
    description: "课程简介",
    pages: 10,
    duration: "30分钟",
    status: "new", // new/learning/completed
    script: [
        { page: 1, content: "第1页讲稿内容", duration: 5000 },
        // ... 更多页面
    ]
}
```

### 集成后端API

当前使用模拟数据，可以扩展以下API：

1. **课程列表API**
   ```javascript
   fetch('/api/courses')
     .then(res => res.json())
     .then(courses => this.courses = courses);
   ```

2. **问答API**
   ```javascript
   fetch('/api/ask', {
     method: 'POST',
     body: JSON.stringify({
       courseId: this.currentCourse.id,
       question: question,
       context: this.scriptData
     })
   })
   ```

3. **PPT内容API**
   ```javascript
   fetch(`/api/ppt/${courseId}`)
     .then(res => res.json())
     .then(data => this.loadPPT(data));
   ```

## 后续优化方向

- [ ] 支持上传真实PPT文件
- [ ] AI语音识别生成讲稿
- [ ] 学习进度持久化存储
- [ ] 多语言支持
- [ ] 移动端APP封装

## 许可证

MIT License
