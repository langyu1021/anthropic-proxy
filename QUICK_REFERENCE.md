# 快速参考卡

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/healthz` | 健康检查 |
| GET | `/api/v1/models` | 模型列表 |
| POST | `/api/v1/messages` | 发送消息 |

## 认证

```
Authorization: Bearer YOUR_PROXY_API_KEY
```

## 支持的模型

- `claude-opus-4-7` - 最强大
- `claude-opus-4-6` - 强大
- `claude-sonnet-4-6` - 平衡
- `claude-haiku-4-5` - 最快

## 快速开始

1. 在 Railway 创建项目
2. 连接此 GitHub 仓库
3. 添加 Anthropic AI 集成
4. 设置 PROXY_API_KEY 环境变量
5. 部署！
