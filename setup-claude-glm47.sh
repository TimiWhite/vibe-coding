#!/bin/bash

# 脚本功能：安装Claude Code并切换到GLM-4.7模型

echo "===================================="
echo "Claude Code + GLM-4.7 安装配置脚本"
echo "===================================="
echo ""
echo "注意：本脚本已更新为支持Claude Code Agent Skill结构"
echo "完整的Agent Skill位于：/Users/timi/my-todo/Skills/claude-glm47-switch/"
echo ""

# 检查Node.js版本
echo "1. 检查Node.js版本..."
node -v
if [ $? -ne 0 ]; then
  echo "错误：未找到Node.js，请先安装Node.js 18+"
  exit 1
fi

# 安装Claude Code
echo "\n2. 安装Claude Code..."
npm install -g @anthropic-ai/claude-code
if [ $? -ne 0 ]; then
  echo "错误：Claude Code安装失败"
  exit 1
fi

# 验证Claude Code安装
echo "\n3. 验证Claude Code安装..."
claude --version
if [ $? -ne 0 ]; then
  echo "错误：Claude Code验证失败"
  exit 1
fi

# 安装LiteLLM
echo "\n4. 安装LiteLLM..."
pip install litellm[proxy]
if [ $? -ne 0 ]; then
  echo "警告：LiteLLM安装失败，尝试不使用proxy选项..."
  pip install litellm
  if [ $? -ne 0 ]; then
    echo "错误：LiteLLM安装失败"
    exit 1
  fi
fi

# 创建配置文件目录
echo "\n5. 创建配置文件..."
mkdir -p ~/.claude

# 创建LiteLLM配置文件
cat > /Users/timi/my-todo/config.yaml << EOF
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
EOF

echo "配置文件已创建：/Users/timi/my-todo/config.yaml"
echo "请记得在配置文件中填写您的智谱AI API密钥"

# 启动LiteLLM代理服务
echo "\n6. 启动LiteLLM代理服务..."
# 检查是否已有LiteLLM进程在运行
if pgrep -f "litellm --config" > /dev/null; then
  echo "LiteLLM服务已在运行，停止旧实例..."
  pkill -f "litellm --config"
  sleep 2
fi

# 在后台启动LiteLLM服务
litellm --config /Users/timi/my-todo/config.yaml --port 15721 > /Users/timi/my-todo/litellm.log 2>&1 &
echo "LiteLLM服务已启动，日志输出到：/Users/timi/my-todo/litellm.log"
sleep 3

# 设置环境变量
echo "\n7. 设置环境变量..."
# 检查是否已在.zshrc中设置
if ! grep -q "ANTHROPIC_BASE_URL" ~/.zshrc; then
  echo 'export ANTHROPIC_BASE_URL=http://127.0.0.1:15721' >> ~/.zshrc
  echo "已将ANTHROPIC_BASE_URL添加到~/.zshrc"
fi

if ! grep -q "ANTHROPIC_AUTH_TOKEN" ~/.zshrc; then
  echo 'export ANTHROPIC_AUTH_TOKEN=test_key' >> ~/.zshrc
  echo "已将ANTHROPIC_AUTH_TOKEN添加到~/.zshrc"
fi

# 加载环境变量
source ~/.zshrc

# 测试Claude Code连接
echo "\n8. 测试Claude Code连接..."
bash -c "export ANTHROPIC_BASE_URL=http://127.0.0.1:15721 && export ANTHROPIC_AUTH_TOKEN=test_key && claude '/status'" &

# 等待一段时间让Claude Code启动
sleep 5

# 切换到GLM-4.7模型
echo "\n9. 切换到GLM-4.7模型..."
bash -c "export ANTHROPIC_BASE_URL=http://127.0.0.1:15721 && export ANTHROPIC_AUTH_TOKEN=test_key && claude '/model glm-4.7'" &

echo "\n===================================="
echo "操作完成！"
echo "===================================="
echo "后续使用步骤："
echo "1. 方法一：使用Agent Skill（推荐）"
echo "   - GLM-4.7模型：cd /Users/timi/my-todo/Skills/claude-glm47-switch && ./setup.sh"
echo "   - Kimi K2模型：cd /Users/timi/my-todo/Skills/claude-kimi-switch && ./setup.sh"
echo ""
echo "2. 方法二：手动操作"
echo "   - 确保LiteLLM服务正在运行: litellm --config /Users/timi/my-todo/config.yaml --port 15721"
echo "   - 运行Claude Code: claude"
echo "   - 切换到GLM-4.7模型: 在Claude Code中输入 /model glm-4.7"
echo "   - 切换到Kimi K2模型: 在Claude Code中输入 /model kimi-k2"
echo ""
echo "3. 方法三：使用Claude Code内置技能系统"
echo "   - 在Claude Code中输入：/skills"
echo "   - 选择 claude-glm47-switch 技能（GLM-4.7模型）"
echo "   - 选择 claude-kimi-switch 技能（Kimi K2模型）"
echo ""
echo "注意：请确保在对应的config.yaml中填写了正确的API密钥"
echo "- GLM-4.7模型需要智谱AI API密钥"
echo "- Kimi K2模型需要Moonshot AI API密钥"