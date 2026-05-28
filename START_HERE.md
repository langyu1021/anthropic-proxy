# 🚀 从这里开始

欢迎！这是一个完整的 Anthropic API 反向代理项目，已为 Railway 部署做好准备。

## 🎯 3 步快速部署

### 第 1 步：在 Railway 创建项目
1. 访问 https://railway.app
2. 点击 "New Project"
3. 选择 "Deploy from GitHub"
4. 授权并选择此仓库

### 第 2 步：添加 Anthropic AI 集成
1. 在项目设置中找到 "Integrations"
2. 搜索 "Anthropic AI"
3. 完成授权
4. 系统会自动注入 API 密钥

### 第 3 步：设置环境变量
- 在 Railway 仪表板中设置 `PROXY_API_KEY` 
- 值可以是任意强密码字符串
- 例如: `sk-proxy-abc123xyz789` 

## 🔑 关键信息

### 支持的模型
- `claude-opus-4-7` (最强大)
- `claude-opus-4-6` 
- `claude-sonnet-4-6` (平衡)
- `claude-haiku-4-5` (最快)

### API 端点
- `GET /api/healthz` - 健康检查
- `GET /api/v1/models` - 获取模型列表
- `POST /api/v1/messages` - 发送消息

### 认证
所有 API 请求都需要 Bearer Token：

```
Authorization: Bearer YOUR_PROXY_API_KEY
```

## 💡 本地开发（可选）

```bash
pnpm install
pnpm dev
```

## 🎉 完成！
一旦部署完成，你就有了一个完全功能的 Anthropic API 反向代理！
