from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.agent import agent_executor
from app.schemas import InteractionInput, InteractionOutput
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="AI-First CRM HCP Module")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to AI-First CRM HCP Module API"}

class ChatRequest(BaseModel):
    message: str
    thread_id: str = "default"

@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    inputs = {"messages": [("user", request.message)]}
    config = {"configurable": {"thread_id": request.thread_id}}
    
    # Run the agent
    result = agent_executor.invoke(inputs, config=config)
    
    # Extract the last message from the agent
    last_message = result["messages"][-1].content
    return {"response": last_message}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
