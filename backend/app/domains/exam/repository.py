class ExamRepository:
    def get_stock_by_id(self, item_id: int) -> int:
        # Mocking the stock value based on ID
        mock_data = {
            1: 20,
            2: 50,
            8: 75,
            9: 90
        }
        return mock_data.get(item_id, 50)
