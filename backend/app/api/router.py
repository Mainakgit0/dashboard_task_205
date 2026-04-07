from fastapi import APIRouter
from app.domains.exam.router import router as exam_router
from app.domains.dvs.router import router as dvs_router
from app.domains.fee.router import router as fee_router

api_router = APIRouter()

api_router.include_router(exam_router, prefix="/exam", tags=["exam"])
api_router.include_router(dvs_router, prefix="/dvs", tags=["dvs"])
api_router.include_router(fee_router, prefix="/fee", tags=["fee"])
