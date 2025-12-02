import os
from dotenv import load_dotenv

load_dotenv()

from langchain_groq import ChatGroq
from langgraph.prebuilt import create_react_agent
from langgraph.checkpoint.memory import MemorySaver
from app.tools import log_interaction, edit_interaction, get_hcp_info, schedule_followup, search_medical_literature

# Initialize Groq LLM
# Ensure GROQ_API_KEY is set in environment variables
llm = ChatGroq(
    model="gemma2-9b-it",
    temperature=0,
    max_tokens=None,
    timeout=None,
    max_retries=2,
)

tools = [log_interaction, edit_interaction, get_hcp_info, schedule_followup, search_medical_literature]

# Initialize Memory
memory = MemorySaver()

# Create the Agent
agent_executor = create_react_agent(llm, tools, checkpointer=memory)
