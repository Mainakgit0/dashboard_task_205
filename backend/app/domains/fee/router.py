from fastapi import APIRouter, Depends
from typing import List
from app.domains.fee.schemas import FeeDataPoint
from app.domains.fee.service import FeeService

router = APIRouter()

def get_fee_service():
    return FeeService()

@router.get("/{entity_id}", response_model=List[FeeDataPoint])
def get_fee_collection_trend(entity_id: int, service: FeeService = Depends(get_fee_service)):
    return service.get_fee_collection_trend(entity_id)
