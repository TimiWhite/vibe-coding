---
name: claude-kimi-switch
description: Switches Claude Code to use Kimi K2 model via LiteLLM proxy. Use when you need to change Claude Code's model to Kimi K2.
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

3. **Start LiteLLM proxy**
   - Run: `litellm --config config.yaml --port 15721`

4. **Set environment variables**
   - Run:
     ```bash
     export ANTHROPIC_BASE_URL=http://127.0.0.1:15721
     export ANTHROPIC_AUTH_TOKEN=test_key
     ```

5. **Switch to Kimi K2 model**
   - In Claude Code, run: `/model kimi-k2`

6. **Verify the switch**
   - Test with a simple query to ensure Kimi K2 is responding

# Important Notes

- Replace `your_api_key_here` with your actual Moonshot AI API key
- Ensure the LiteLLM service is running before switching models
- The skill uses gpt-3.5-turbo as the model name to compatibility with Moonshot AI API
- For persistent setup, add environment variables to your shell configuration file