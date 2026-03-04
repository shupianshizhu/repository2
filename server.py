#!/usr/bin/env python3
"""
AI智能教学助手 - 简单HTTP服务器
用于本地开发和测试

使用方法:
    python server.py

然后访问 http://localhost:8080
"""

import http.server
import socketserver
import os

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

os.chdir(os.path.dirname(os.path.abspath(__file__)))

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    print(f"🚀 AI智能教学助手服务器已启动!")
    print(f"📚 请访问: http://localhost:{PORT}")
    print(f"⛔ 按 Ctrl+C 停止服务器")
    httpd.serve_forever()
