---
name: claude-glm47-switch
description: Switches Claude Code to use GLM-4.7 model via LiteLLM proxy. Use when you need to change Claude Code's model to GLM-4.7.
---

# Instructions

1. **Check if LiteLLM is installed**
   - Run: `pip install litellm[proxy]` if not already installed

2. **Configure LiteLLM**
   - Create or update config.yaml with:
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

3. **Start LiteLLM proxy**
   - Run: `litellm --config config.yaml --port 15721`

4. **Set environment variables**
   - Run:
     ```bash
     export ANTHROPIC_BASE_URL=http://127.0.0.1:15721
     export ANTHROPIC_AUTH_TOKEN=test_key
     ```

5. **Switch to GLM-4.7 model**
   - In Claude Code, run: `/model glm-4.7`

6. **Verify the switch**
   - Test with a simple query to ensure GLM-4.7 is responding

# Important Notes

- Replace `your_api_key_here` with your actual Zhipu AI API key
- Ensure the LiteLLM service is running before switching models
- The skill uses gpt-3.5-turbo as the model name to compatibility with Zhipu AI API
- For persistent setup, add environment variables to your shell configuration file