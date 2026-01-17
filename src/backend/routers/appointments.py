"""
Appointments router - Booking management
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from database import get_db
from models import Appointment, User, Service
from schemas import AppointmentCreate, AppointmentResponse, AppointmentUpdate
from auth import get_current_active_user, require_admin

router = APIRouter(prefix="/appointments", tags=["Appointments"])

@router.get("/", response_model=List[AppointmentResponse])
def get_appointments(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get all appointments (filtered by user role)"""
    query = db.query(Appointment)
    
    # Filter by role
    if current_user.role == "client":
        query = query.filter(Appointment.client_id == current_user.id)
    elif current_user.role == "professional":
        query = query.filter(Appointment.professional_id == current_user.id)
    # Admin can see all
    
    appointments = query.offset(skip).limit(limit).all()
    
    # Add related data
    result = []
    for apt in appointments:
        apt_dict = AppointmentResponse.model_validate(apt).model_dump()
        apt_dict["client_name"] = apt.client.name
        apt_dict["professional_name"] = apt.professional.name
        apt_dict["service_name"] = apt.service.name
        result.append(apt_dict)
    
    return result

@router.get("/{appointment_id}", response_model=AppointmentResponse)
def get_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get specific appointment"""
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Check access permissions
    if current_user.role == "client" and appointment.client_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    elif current_user.role == "professional" and appointment.professional_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    apt_dict = AppointmentResponse.model_validate(appointment).model_dump()
    apt_dict["client_name"] = appointment.client.name
    apt_dict["professional_name"] = appointment.professional.name
    apt_dict["service_name"] = appointment.service.name
    
    return apt_dict

@router.post("/", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
def create_appointment(
    appointment_data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Create new appointment"""
    # Verify service exists
    service = db.query(Service).filter(Service.id == appointment_data.service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    # Verify professional exists
    professional = db.query(User).filter(
        User.id == appointment_data.professional_id,
        User.role == "professional"
    ).first()
    if not professional:
        raise HTTPException(status_code=404, detail="Professional not found")
    
    # Create appointment
    new_appointment = Appointment(
        client_id=current_user.id,
        professional_id=appointment_data.professional_id,
        service_id=appointment_data.service_id,
        date=appointment_data.date,
        time=appointment_data.time,
        notes=appointment_data.notes
    )
    
    db.add(new_appointment)
    db.commit()
    db.refresh(new_appointment)
    
    apt_dict = AppointmentResponse.model_validate(new_appointment).model_dump()
    apt_dict["client_name"] = current_user.name
    apt_dict["professional_name"] = professional.name
    apt_dict["service_name"] = service.name
    
    return apt_dict

@router.put("/{appointment_id}", response_model=AppointmentResponse)
def update_appointment(
    appointment_id: int,
    appointment_data: AppointmentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update appointment"""
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Check permissions
    if current_user.role == "client" and appointment.client_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    elif current_user.role == "professional" and appointment.professional_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    # Update fields
    update_data = appointment_data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(appointment, key, value)
    
    db.commit()
    db.refresh(appointment)
    
    apt_dict = AppointmentResponse.model_validate(appointment).model_dump()
    apt_dict["client_name"] = appointment.client.name
    apt_dict["professional_name"] = appointment.professional.name
    apt_dict["service_name"] = appointment.service.name
    
    return apt_dict

@router.patch("/{appointment_id}/cancel", response_model=AppointmentResponse)
def cancel_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Cancel appointment"""
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    # Check permissions
    if current_user.role == "client" and appointment.client_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    appointment.status = "cancelled"
    db.commit()
    db.refresh(appointment)
    
    apt_dict = AppointmentResponse.model_validate(appointment).model_dump()
    apt_dict["client_name"] = appointment.client.name
    apt_dict["professional_name"] = appointment.professional.name
    apt_dict["service_name"] = appointment.service.name
    
    return apt_dict

@router.get("/client/{client_id}", response_model=List[AppointmentResponse])
def get_client_appointments(
    client_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get appointments for specific client"""
    if current_user.role == "client" and current_user.id != client_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    appointments = db.query(Appointment).filter(Appointment.client_id == client_id).all()
    
    result = []
    for apt in appointments:
        apt_dict = AppointmentResponse.model_validate(apt).model_dump()
        apt_dict["client_name"] = apt.client.name
        apt_dict["professional_name"] = apt.professional.name
        apt_dict["service_name"] = apt.service.name
        result.append(apt_dict)
    
    return result

@router.get("/professional/{professional_id}", response_model=List[AppointmentResponse])
def get_professional_appointments(
    professional_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get appointments for specific professional"""
    if current_user.role == "professional" and current_user.id != professional_id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    appointments = db.query(Appointment).filter(Appointment.professional_id == professional_id).all()
    
    result = []
    for apt in appointments:
        apt_dict = AppointmentResponse.model_validate(apt).model_dump()
        apt_dict["client_name"] = apt.client.name
        apt_dict["professional_name"] = apt.professional.name
        apt_dict["service_name"] = apt.service.name
        result.append(apt_dict)
    
    return result
