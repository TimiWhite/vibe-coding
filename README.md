# Claude Code + GLM-4.7 配置指南

本指南提供了如何安装Claude Code并切换到GLM-4.7模型的详细步骤。

## 准备工作

1. **Node.js**：确保已安装Node.js 18+版本
2. **Python**：确保已安装Python 3.7+版本
3. **智谱AI API密钥**：需要从[智谱AI官网](https://open.bigmodel.cn/)获取API密钥

## 快速开始

### 使用自动化脚本

1. **运行配置脚本**：
   ```bash
   cd /Users/timi/my-todo
   ./setup-claude-glm47.sh
   ```

2. **编辑配置文件**：
   脚本运行完成后，需要编辑配置文件填写API密钥：
   ```bash
   nano /Users/timi/my-todo/config.yaml
   ```
   将`your_api_key_here`替换为实际的智谱AI API密钥。

3. **启动服务**：
   脚本会自动启动LiteLLM服务，也可以手动启动：
   ```bash
   litellm --config /Users/timi/my-todo/config.yaml --port 15721
   ```

4. **使用Claude Code**：
   ```bash
   claude
   ```
   在Claude Code中，可以输入`/model glm-4.7`切换到GLM-4.7模型。

## 手动配置步骤

如果需要手动配置，可以按照以下步骤操作：

### 1. 安装Claude Code
```bash
npm install -g @anthropic-ai/claude-code
```

### 2. 安装LiteLLM
```bash
pip install litellm[proxy]
```

### 3. 创建配置文件
创建`config.yaml`文件，内容如下：
```yaml
model_list:
  - model_name: claude-sonnet-4-6
    litellm_params:
      model: gpt-3.5-turbo
      api_key: your_api_key_here
      base_url: https://api.zhipuai.com/v4/chat/completions

  - model_name: Default
    litellm_params:
      model: gpt-3.5-turbo
      api_key: your_api_key_here
      base_url: https://api.zhipuai.com/v4/chat/completions

  - model_name: glm-4.7
    litellm_params:
      model: gpt-3.5-turbo
      api_key: your_api_key_here
      base_url: https://api.zhipuai.com/v4/chat/completions
```

### 4. 启动LiteLLM服务
```bash
litellm --config /Users/timi/my-todo/config.yaml --port 15721
```

### 5. 设置环境变量
```bash
export ANTHROPIC_BASE_URL=http://127.0.0.1:15721
export ANTHROPIC_AUTH_TOKEN=test_key
```

### 6. 启动Claude Code并切换模型
```bash
claude
# 在Claude Code中输入
# /model glm-4.7
```

## 故障排查

### 常见问题

1. **LiteLLM启动失败**：
   - 检查端口15721是否被占用
   - 检查配置文件格式是否正确

2. **Claude Code无法连接**：
   - 确保LiteLLM服务正在运行
   - 检查环境变量是否正确设置

3. **模型切换失败**：
   - 确保配置文件中已添加glm-4.7模型
   - 检查API密钥是否正确

### 查看日志

- LiteLLM日志：`/Users/timi/my-todo/litellm.log`
- 脚本执行日志：运行脚本时会在终端显示

## 后续使用

### 启动服务
每次使用前，确保LiteLLM服务正在运行：
```bash
litellm --config /Users/timi/my-todo/config.yaml --port 15721
```

### 运行Claude Code
```bash
claude
```

### 切换模型
在Claude Code中输入：
```
/model glm-4.7
```

## 注意事项

1. **API密钥安全**：请不要将API密钥提交到版本控制系统中
2. **服务费用**：使用智谱AI API会产生费用，请关注使用量
3. **网络连接**：确保网络连接稳定，能够访问智谱AI API
4. **版本更新**：定期更新Claude Code和LiteLLM以获得最佳体验

## 相关资源

- [Claude Code官方文档](https://docs.anthropic.com/claude/docs/claude-code)
- [LiteLLM官方文档](https://docs.litellm.ai/)
- [智谱AI API文档](https://open.bigmodel.cn/doc/api)