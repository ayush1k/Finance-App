# backend/chatbot.py
from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch
import re

app = Flask(__name__)
CORS(app)  # Allow React frontend to call this API

# Enhanced financial context with specific examples
FINANCIAL_CONTEXT = """
[Financial Expert]
You are a certified financial advisor. Provide specific, detailed answers:

For Needs vs Wants:
- Needs: Essential expenses (housing, food, utilities)
- Wants: Non-essential spending (entertainment, dining out)
- Budgeting rule: Typically allocate 50% to needs, 30% to wants, 20% to savings

For Saving Questions:
- Suggest specific percentages (e.g., "Aim to save 20% of income")
- Provide concrete strategies (automated transfers, expense tracking)

For Investment Questions:
- Discuss diversification strategies
- Mention risk management techniques

Examples:
User: Difference between needs and wants?
Assistant: Needs are essential expenses required for basic living, such as rent, groceries, and utilities. Wants are discretionary expenses like dining out or entertainment. A common budgeting guideline is to allocate 50% of your income to needs, 30% to wants, and 20% to savings.

User: How can I save more money?
Assistant: To save more, consider these strategies: 1) Set up automatic transfers to a savings account each month. 2) Track your expenses using an app or spreadsheet to identify areas to cut back. 3) Reduce discretionary spending, such as subscriptions or frequent coffee runs. Aim to save at least 20% of your income.
"""

# Model setup
MODEL_NAME = "microsoft/DialoGPT-medium"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)

# Ensure we have a padding token
tokenizer.pad_token = tokenizer.eos_token

def analyze_question(text):
    """Classify question into financial categories via regex."""
    patterns = {
        'needs_wants': r"\b(needs\s+and\s+wants|wants\s+vs\s+needs|essential\s+vs\s+discretionary)\b",
        'saving':      r"\b(save|savings|emergency fund)\b",
        'budgeting':   r"\b(budget|spending plan|allocate)\b",
        'investing':   r"\b(invest|stock|portfolio)\b",
        'debt':        r"\b(debt|loan|credit card)\b"
    }
    for category, pat in patterns.items():
        if re.search(pat, text, re.IGNORECASE):
            return category
    return 'general'

def validate_response(resp, category):
    """Simple validation: enough length and contains at least one keyword."""
    if len(resp.split()) < 8:
        return False
    keywords = {
        'needs_wants': ['needs','wants','essential','discretionary'],
        'saving':      ['save','savings','income'],
        'budgeting':   ['budget','allocate','plan'],
        'investing':   ['invest','portfolio','diversify'],
        'debt':        ['debt','loan','repay']
    }
    if category in keywords:
        return any(k in resp.lower() for k in keywords[category])
    return True

def get_fallback(category):
    fallbacks = {
        'needs_wants': "Needs are essential expenses like housing. Wants are non-essentials like entertainment. A common rule is 50% needs, 30% wants, 20% savings.",
        'saving':      "Try automating 20% of your income into savings, track spending, and cut unnecessary subscriptions.",
        'budgeting':   "Use the 50/30/20 rule or zero-based budgeting: assign every rupee a purpose.",
        'investing':   "Diversify across assets, start with low-cost index funds, and invest regularly.",
        'debt':        "Prioritize high-interest debt first (avalanche method) or small balances first (snowball method).",
        'general':     "Track expenses, build an emergency fund, and review your financial plan monthly."
    }
    return fallbacks.get(category, fallbacks['general'])

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json or {}
    user_input = data.get("message", "").strip()
    if not user_input:
        return jsonify({"reply": "Please provide a financial question."}), 400

    category = analyze_question(user_input)
    # Build prompt
    prompt = f"{FINANCIAL_CONTEXT}\n\nUser: {user_input}\nAssistant:"
    # Tokenize
    inputs = tokenizer(prompt, return_tensors="pt", truncation=True, padding=True, max_length=512)
    # Generate
    outputs = model.generate(
        inputs.input_ids,
        attention_mask=inputs.attention_mask,
        max_new_tokens=150,
        do_sample=True,
        temperature=0.7,
        top_p=0.9,
        top_k=50,
        repetition_penalty=1.1,
        pad_token_id=tokenizer.eos_token_id
    )
    full = tokenizer.decode(outputs[0], skip_special_tokens=True)
    # Extract assistant portion
    parts = full.split("Assistant:")
    reply = parts[-1].strip() if len(parts)>1 else full.strip()
    # Clean
    reply = "\n".join(line.strip() for line in reply.splitlines() if not line.startswith("User:"))
    # Validate
    if not validate_response(reply, category):
        reply = get_fallback(category)

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)

