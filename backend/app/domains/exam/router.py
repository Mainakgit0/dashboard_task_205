from fastapi import APIRouter, Depends
from app.domains.exam.schemas import ExamStockResponse
from app.domains.exam.service import ExamService

router = APIRouter()

def get_exam_service():
    return ExamService()

@router.get("/{item_id}", response_model=ExamStockResponse)
def get_exam_management_stock(item_id: int, service: ExamService = Depends(get_exam_service)):
    return service.get_exam_stock(item_id)
