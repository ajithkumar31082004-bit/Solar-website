from fastapi import APIRouter, Depends
from typing import List
import schemas

router = APIRouter()

mock_products = [
    {
        "id": 1, "name": "SolarMax Pro 400W Monocrystalline Panel", "slug": "solarmax-pro-400w",
        "category": "solar-panel", "brand": "Waaree", "price": 18500.0, "capacity": "400W",
        "description": "High efficiency monocrystalline panel", "rating": 4.8, "in_stock": True
    },
    {
        "id": 2, "name": "PowerTech 5kW Hybrid Inverter", "slug": "powertech-5kw-hybrid",
        "category": "inverter", "brand": "Growatt", "price": 45000.0, "capacity": "5kW",
        "description": "Advanced hybrid inverter with MPPT", "rating": 4.7, "in_stock": True
    }
]

@router.get("/", response_model=List[schemas.ProductResponse])
def get_products():
    return mock_products

@router.get("/{slug}", response_model=schemas.ProductResponse)
def get_product(slug: str):
    for p in mock_products:
        if p["slug"] == slug:
            return p
    return mock_products[0]
