#!/bin/bash

# 脚本功能：快速设置Claude Code + Kimi K2环境

echo "===================================="
echo "Claude Code + Kimi K2 快速设置脚本"
echo "===================================="

# 检查Node.js版本
echo "1. 检查Node.js版本..."
node -v
if [ $? -ne 0 ]; then
  echo "错误：未找到Node.js，请先安装Node.js 18+"
  exit 1
fi

# 检查Claude Code是否安装
echo "\n2. 检查Claude Code安装..."
claude --version
if [ $? -ne 0 ]; then
  echo "安装Claude Code..."
  npm install -g @anthropic-ai/claude-code
  if [ $? -ne 0 ]; then
    echo "错误：Claude Code安装失败"
    exit 1
  fi
fi

# 检查LiteLLM是否安装
echo "\n3. 检查LiteLLM安装..."
pip show litellm > /dev/null 2>&1
if [ $? -ne 0 ]; then
  echo "安装LiteLLM..."
  pip install litellm[proxy]
  if [ $? -ne 0 ]; then
    echo "警告：LiteLLM安装失败，尝试不使用proxy选项..."
    pip install litellm
    if [ $? -ne 0 ]; then
      echo "错误：LiteLLM安装失败"
      exit 1
    fi
  fi
fi

# 创建配置文件
echo "\n4. 创建配置文件..."
cat > config.yaml << EOF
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
EOF

echo "配置文件已创建：config.yaml"
echo "请记得在配置文件中填写您的 moonshot AI API密钥"

# 启动LiteLLM代理服务
echo "\n5. 启动LiteLLM代理服务..."
# 检查是否已有LiteLLM进程在运行
if pgrep -f "litellm --config" > /dev/null; then
  echo "LiteLLM服务已在运行，停止旧实例..."
  pkill -f "litellm --config"
  sleep 2
fi

# 在后台启动LiteLLM服务
litellm --config config.yaml --port 15721 > litellm.log 2>&1 &
echo "LiteLLM服务已启动，日志输出到：litellm.log"
sleep 3

# 设置环境变量
echo "\n6. 设置环境变量..."
# 临时设置环境变量
export ANTHROPIC_BASE_URL=http://127.0.0.1:15721
export ANTHROPIC_AUTH_TOKEN=test_key

echo "环境变量已设置"
echo "ANTHROPIC_BASE_URL: $ANTHROPIC_BASE_URL"
echo "ANTHROPIC_AUTH_TOKEN: $ANTHROPIC_AUTH_TOKEN"

# 测试连接
echo "\n7. 测试连接..."
bash -c "claude '/status'" &
sleep 3

# 切换模型
echo "\n8. 切换到Kimi K2模型..."
bash -c "claude '/model kimi-k2'" &
sleep 3

echo "\n===================================="
echo "设置完成！"
echo "===================================="
echo "使用方法："
echo "1. 确保LiteLLM服务正在运行"
echo "2. 运行：claude"
echo "3. 在Claude Code中输入：/model kimi-k2（如果尚未切换）"
echo "4. 开始使用Kimi K2模型"
echo ""
echo "注意：请确保已在config.yaml中填写正确的 moonshot AI API密钥"