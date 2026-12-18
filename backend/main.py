from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import redis
from contextlib import asynccontextmanager
from pydantic import BaseModel

REDIS_URL = "redis://localhost:6381/0"

redis_client = redis.from_url(REDIS_URL, decode_responses=True, max_connections=20)

@asynccontextmanager
async def lifespan(app:FastAPI):
    redis_client.ping()
    yield
    redis_client.close()



app = FastAPI(title="Online-Indicator", lifespan=lifespan)


app.add_middleware(
    CORSMiddleware,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_origins=["http://localhost:5173"],
    allow_credentials=False,
    allow_headers=["Content-Type"]
)




class Heartbeat(BaseModel):
    userId: str

@app.post("/api/heartbeat", status_code=204)
def heartbeat(body: Heartbeat):
    redis_client.set(f"online:{body.userId}",1,ex=60)

@app.get("/api/online")
def online():    
    return [key.removeprefix("online:") for key in redis_client.scan_iter(match="online:*", count=100)] 
