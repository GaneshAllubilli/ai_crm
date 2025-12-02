from langchain_core.tools import tool
from app.database import SessionLocal
from app.models import Interaction, HCP
from datetime import datetime

@tool
def log_interaction(hcp_name: str, interaction_type: str, notes: str, next_steps: str = ""):
    """Logs a new interaction with an HCP. Use this when the user wants to save a meeting or call note."""
    db = SessionLocal()
    try:
        # Simple lookup or create for HCP (demo purpose)
        hcp = db.query(HCP).filter(HCP.name == hcp_name).first()
        if not hcp:
            hcp = HCP(name=hcp_name, specialty="General", hospital="Unknown")
            db.add(hcp)
            db.commit()
            db.refresh(hcp)
        
        interaction = Interaction(
            hcp_id=hcp.id,
            type=interaction_type,
            notes=notes,
            next_steps=next_steps,
            date=datetime.utcnow()
        )
        db.add(interaction)
        db.commit()
        return f"Interaction logged successfully for {hcp_name}."
    except Exception as e:
        return f"Error logging interaction: {str(e)}"
    finally:
        db.close()

@tool
def edit_interaction(interaction_id: int, new_notes: str):
    """Edits an existing interaction's notes."""
    db = SessionLocal()
    try:
        interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
        if interaction:
            interaction.notes = new_notes
            db.commit()
            return f"Interaction {interaction_id} updated."
        return "Interaction not found."
    finally:
        db.close()

@tool
def get_hcp_info(hcp_name: str):
    """Retrieves information about a specific HCP."""
    db = SessionLocal()
    try:
        hcp = db.query(HCP).filter(HCP.name == hcp_name).first()
        if hcp:
            return f"HCP: {hcp.name}, Specialty: {hcp.specialty}, Hospital: {hcp.hospital}"
        return f"HCP {hcp_name} not found."
    finally:
        db.close()

@tool
def schedule_followup(hcp_name: str, date: str, topic: str):
    """Schedules a follow-up meeting or call."""
    return f"Follow-up scheduled with {hcp_name} on {date} regarding {topic}."

@tool
def search_medical_literature(query: str):
    """Searches for medical literature relevant to a topic."""
    # Mock implementation
    return f"Found 3 recent articles regarding '{query}': 1. Advances in X... 2. Clinical trials for Y... 3. New guidelines for Z..."
