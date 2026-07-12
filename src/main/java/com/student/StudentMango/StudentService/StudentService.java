package com.student.StudentMango.StudentService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.student.StudentMango.model.Student;
import com.student.StudentMango.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repository;

    // Save Student
    public Student saveStudent(Student student) {
        return repository.save(student);
    }

    // Get All Students
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    // Get Student By ID
    public Student getStudentById(int id) {
        return repository.findById(id).orElse(null);
    }

    // Update Student
    public Student updateStudent(Student student) {
        return repository.save(student);
    }

    // Delete Student
    public String deleteStudent(int id) {
        repository.deleteById(id);
        return "Student Deleted Successfully";
    }
}