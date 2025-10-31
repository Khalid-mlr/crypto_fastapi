from fastapi import APIRouter
import httpx

router = APIRouter(prefix="/api", tags=["price"])

BASE_URL = "https://api.coingecko.com/api/v3/simple/price"

@router.get("/ton")
async def get_ton_price():
    async with httpx.AsyncClient() as client:
        response = await client.get(
            "https://api.coingecko.com/api/v3/simple/price",
            params={"ids": "the-open-network", "vs_currencies": "usd"}
        )
        return response.json()
