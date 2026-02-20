# Claude Code + Kimi K2 Switch Skill

这是一个Claude Code Agent Skill，用于将Claude Code切换到使用Kimi K2模型。

## 功能特性

- 🚀 快速设置Claude Code与Kimi K2的连接
- 🔧 自动配置LiteLLM代理服务
- 📝 提供详细的使用说明和步骤
- 🔄 支持一键切换到Kimi K2模型

## 目录结构

```
Skills/
└── claude-kimi-switch/
    ├── SKILL.md         # 技能定义文件
    ├── setup.sh         # 快速设置脚本
    └── README.md        # 本说明文件
```

## 安装方法

### 方法一：使用快速设置脚本

1. 进入技能目录：
   ```bash
   cd /Users/timi/my-todo/Skills/claude-kimi-switch
   ```

2. 运行设置脚本：
   ```bash
   ./setup.sh
   ```

3. 按照脚本提示完成设置，包括：
   - 检查Node.js和Claude Code安装
   - 安装LiteLLM（如果未安装）
   - 创建并配置config.yaml文件
   - 启动LiteLLM代理服务
   - 设置环境变量
   - 测试连接并切换到Kimi K2模型

### 方法二：手动设置

1. **安装依赖**：
   ```bash
   # 安装Claude Code
   npm install -g @anthropic-ai/claude-code
   
   # 安装LiteLLM
   pip install litellm[proxy]
   ```

2. **配置LiteLLM**：
   创建`config.yaml`文件，内容如下：
   ```yaml
   model_list:
     - model_name: claude-sonnet-4-6
       litellm_params:
         model: gpt-3.5-turbo
         api_key: your_api_key_here
         base_url: https://api.moonshot.cn/v1/chat/completions

     - model_name: Default
       litellm_params:
         model: gpt-3.5-turbo
         api_key: your_api_key_here
         base_url: https://api.moonshot.cn/v1/chat/completions

     - model_name: kimi-k2
       litellm_params:
         model: gpt-3.5-turbo
         api_key: your_api_key_here
         base_url: https://api.moonshot.cn/v1/chat/completions
   ```
   替换`your_api_key_here`为你的Moonshot AI API密钥。

3. **启动LiteLLM代理**：
   ```bash
   litellm --config config.yaml --port 15721
   ```

4. **设置环境变量**：
   ```bash
   export ANTHROPIC_BASE_URL=http://127.0.0.1:15721
   export ANTHROPIC_AUTH_TOKEN=test_key
   ```

5. **切换到Kimi K2模型**：
   在Claude Code中输入：
   ```
   /model kimi-k2
   ```

## 使用方法

1. **启动服务**：
   确保LiteLLM代理服务正在运行。

2. **运行Claude Code**：
   ```bash
   claude
   ```

3. **切换模型**（如果尚未切换）：
   在Claude Code中输入：
   ```
   /model kimi-k2
   ```

4. **开始使用**：
   现在你可以使用Kimi K2模型进行对话和代码生成了。

## 故障排查

### 常见问题

1. **LiteLLM服务启动失败**
   - 检查端口是否被占用：`lsof -i :15721`
   - 尝试使用不同端口启动：`litellm --config config.yaml --port 15722`

2. **Claude Code无法连接到Kimi K2**
   - 检查LiteLLM服务是否正在运行：`pgrep -f "litellm --config"`
   - 检查环境变量是否正确设置：`echo $ANTHROPIC_BASE_URL`
   - 检查config.yaml中的API密钥是否正确

3. **模型切换失败**
   - 确保LiteLLM服务正在运行
   - 检查网络连接是否正常
   - 验证Moonshot AI API密钥是否有效

### 日志查看

- LiteLLM日志：`cat /Users/timi/my-todo/litellm.log`
- 查看正在运行的进程：`ps aux | grep litellm`

## 注意事项

- 本技能需要Moonshot AI API密钥，请确保你已注册并获取了有效的API密钥
- LiteLLM服务需要在后台运行，如果你关闭终端，服务会停止
- 对于持久化设置，建议将环境变量添加到你的shell配置文件（如~/.zshrc或~/.bashrc）
- 本技能使用gpt-3.5-turbo作为模型名称，以兼容Moonshot AI API

## 版本信息

- **技能版本**：1.0.0
- **支持的模型**：Kimi K2
- **依赖**：
  - Node.js 18+
  - Claude Code
  - LiteLLM
  - Python 3.7+

## 许可证

MIT License