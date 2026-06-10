from fastapi import APIRouter
from sqlalchemy.orm import Session
from database import SessionLocal, get_db
from models import User
from pydantic import BaseModel
from auth import hash_password
from auth import hash_password, verify_password
router = APIRouter(prefix="/users")
from fastapi import Depends

class UserCreate(BaseModel):
    username: str
    password: str

@router.post("/register")
def register(user: UserCreate):
    db: Session = SessionLocal()

    new_user = User(
        username=user.username,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()

    return {
        "message": "User created",
        "coins": 1000
    }
@router.post("/login")
def login(user: UserCreate):
    db: Session = SessionLocal()

    found_user = db.query(User).filter(
        User.username == user.username
    ).first()

    if not found_user:
        return {
            "message": "User not found"
        }

    if not verify_password(
        user.password,
        found_user.password
    ):
        return {
            "message": "Wrong password"
        }

    return {
        "message": "Login successful",
        "coins": found_user.coins
    }
@router.get("/{username}")
def get_user(username: str, db: Session = Depends(get_db)):

    user = db.query(User).filter(
        User.username == username
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    return {
        "username": user.username,
        "coins": user.coins
    }
@router.post("/coinflip")
def coinflip(data: dict, db: Session = Depends(get_db)):

    username = data["username"]
    choice = data["choice"]
    bet = data["bet"]

    user = db.query(User).filter(
        User.username == username
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    import random

    result = random.choice([
        "heads",
        "tails"
    ])

    win = result == choice

    if win:
        user.coins += bet
    else:
        user.coins -= bet

    db.commit()

    return {
        "result": result,
        "win": win,
        "coins": user.coins
    }