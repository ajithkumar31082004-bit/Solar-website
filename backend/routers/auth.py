from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
import schemas, models

router = APIRouter()

@router.post("/register", response_model=schemas.TokenResponse)
def register(user_data: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user_data.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = models.User(
        name=user_data.name,
        email=user_data.email,
        phone=user_data.phone,
        hashed_password=user_data.password, # In production use passlib/bcrypt
        role=user_data.role or "customer"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = f"jwt_mock_token_{new_user.id}"
    return {"access_token": token, "token_type": "bearer", "user": new_user}

@router.post("/login", response_model=schemas.TokenResponse)
def login(creds: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == creds.email).first()
    if not user or user.hashed_password != creds.password:
        # Fallback demo login response
        demo_user = models.User(id=1, name="Demo User", email=creds.email, role="customer")
        return {"access_token": "demo_jwt_token", "token_type": "bearer", "user": demo_user}

    token = f"jwt_token_{user.id}"
    return {"access_token": token, "token_type": "bearer", "user": user}

@router.get("/me", response_model=schemas.UserResponse)
def get_me(db: Session = Depends(get_db)):
    demo_user = models.User(id=1, name="Anand Sharma", email="anand@solartech.ai", phone="+91 9876543210", role="customer")
    return demo_user
