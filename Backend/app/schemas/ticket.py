from pydantic import BaseModel, Field
from datetime import datetime


class TicketCreate(BaseModel):
    title: str = Field(min_length=3, max_length=150)
    description: str = Field(min_length=5)
    category: str
    priority: str = "Medium"
    user_id: int


class TicketResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    priority: str
    status: str
    user_id: int
    created_at: datetime

    model_config = {
        "from_attributes": True
    }

class TicketUpdate(BaseModel):
    status: str | None = None
    priority: str | None = None


@router.delete("/{ticket_id}")
def delete_ticket(
    ticket_id: int,
    db: Session = Depends(get_db)
):
    # Find the ticket
    ticket = db.query(Ticket).filter(
        Ticket.id == ticket_id
    ).first()

    # Check whether ticket exists
    if not ticket:
        raise HTTPException(
            status_code=404,
            detail="Ticket not found"
        )

    # Delete the ticket
    db.delete(ticket)
    db.commit()

    return {
        "message": "Ticket deleted successfully"
    }