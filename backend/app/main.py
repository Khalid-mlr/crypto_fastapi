from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import price
"aaaaaa"

app = FastAPI(title="Crypto Tracker API")

app.include_router(price.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)




