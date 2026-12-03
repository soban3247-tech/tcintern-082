from fastapi import FastAPI, HTTPException, status
from typing import List
from models import StudentCreate, StudentUpdate, StudentResponse
import json
import os
from pathlib import Path

app = FastAPI(
    title="Student Management API",
    description="A simple API to manage student records",
    version="1.0.0"
)

students_db = {}
current_id = 1
DB_FILE = Path(__file__).with_name("students_data.json")

def load_data_from_file():
    global current_id
    if DB_FILE.exists():
        with DB_FILE.open("r", encoding="utf-8") as file:
            try:
                predefined_students = json.load(file)
                for student in predefined_students:
                    student_id = student.get("id", current_id)
                    student["id"] = student_id
                    students_db[student_id] = student
                    
                    if student_id >= current_id:
                        current_id = student_id + 1
            except json.JSONDecodeError as exc:
                raise RuntimeError(f"Cannot read student data in {DB_FILE}") from exc

def save_data_to_file():
    """Helper function to save the current dictionary to the JSON file."""
    temporary_file = DB_FILE.with_suffix(".json.tmp")
    with temporary_file.open("w", encoding="utf-8") as file:
        json.dump(list(students_db.values()), file, indent=2)
    os.replace(temporary_file, DB_FILE)

load_data_from_file()

@app.post("/students", response_model=StudentResponse, status_code=status.HTTP_201_CREATED)
def create_student(student: StudentCreate):
    """Add a new student to the system."""
    global current_id
    
    for existing_student in students_db.values():
        if existing_student["email"].casefold() == student.email.casefold():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, 
                detail="Email already registered"
            )
            
    new_student = student.model_dump()
    new_student["id"] = current_id
    students_db[current_id] = new_student
    current_id += 1
    
    save_data_to_file() 
    return new_student

@app.get("/students", response_model=List[StudentResponse], status_code=status.HTTP_200_OK)
def get_all_students():
    """Return a list of all students."""
    return list(students_db.values())

@app.get("/students/{student_id}", response_model=StudentResponse, status_code=status.HTTP_200_OK)
def get_student(student_id: int):
    """Return a specific student by their ID."""
    if student_id not in students_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Student with ID {student_id} not found"
        )
    return students_db[student_id]

@app.put("/students/{student_id}", response_model=StudentResponse, status_code=status.HTTP_200_OK)
def update_student(student_id: int, student_update: StudentUpdate):
    """Update an existing student's information."""
    if student_id not in students_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Student with ID {student_id} not found"
        )
    
    existing_data = students_db[student_id]
    update_data = student_update.model_dump(exclude_unset=True)

    if "email" in update_data:
        for existing_id, other in students_db.items():
            if existing_id != student_id and other["email"].casefold() == update_data["email"].casefold():
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already registered"
                )
    
    for key, value in update_data.items():
        existing_data[key] = value
        
    students_db[student_id] = existing_data
    
    save_data_to_file() 
    return existing_data

@app.delete("/students/{student_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_student(student_id: int):
    """Delete a student from the system."""
    if student_id not in students_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail=f"Student with ID {student_id} not found"
        )
    
    del students_db[student_id]
    
    save_data_to_file() 
    return None
