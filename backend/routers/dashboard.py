from fastapi import APIRouter

router = APIRouter()

@router.get("/customer")
def get_customer_dashboard():
    return {
        "status": "success",
        "data": {
            "today_generation_kwh": 28.4,
            "monthly_bill_saved_inr": 4850,
            "carbon_saved_tons": 1.2,
            "warranty_years_left": 24.2,
            "system_status": "Optimal",
            "efficiency_percentage": 99.8
        }
    }

@router.get("/admin")
def get_admin_dashboard():
    return {
        "status": "success",
        "data": {
            "total_revenue": 44400000,
            "total_customers": 10482,
            "installed_capacity_mw": 524,
            "pending_installations": 34
        }
    }
