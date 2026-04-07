from typing import List, Dict, Any

class FeeRepository:
    def get_fee_trend(self, entity_id: int) -> List[Dict[str, Any]]:
        # Mocking the fee collection trend
        mock_data = {
            1: [
                {"date": "2023-W1", "value": 150},
                {"date": "2023-W2", "value": 200},
                {"date": "2023-W3", "value": 180},
                {"date": "2023-W4", "value": 250},
                {"date": "2023-W5", "value": 220},
            ]
        }
        return mock_data.get(entity_id, [
            {"date": "2023-W1", "value": 100},
            {"date": "2023-W2", "value": 110}
        ])
