import React, { useEffect, useState } from "react";

import axios from "axios";

import "./App.css";

function App() {

    const API = "http://localhost:8000/api/students";


    // States

    const [students, setStudents] = useState([]);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [course, setCourse] = useState("");

    const [editId, setEditId] = useState(null);


    // 1. GET DATA FROM BACKEND

    const getStudents = async () => {

        try {

            const response = await axios.get(API);

            setStudents(response.data);

        } catch (error) {

            console.log(error);

        }

    };


    // Fetch data when component loads

    useEffect(() => {

        getStudents();

    }, []);


    // 2. ADD STUDENT

    const handleSubmit = async (e) => {

        e.preventDefault();

        const studentData = {
            name,
            email,
            course
        };

        try {

            if (editId) {

                // UPDATE STUDENT

                await axios.put(`${API}/${editId}`, studentData);

                alert("Student Updated Successfully");

            } else {

                // ADD STUDENT

                await axios.post(API, studentData);

                alert("Student Added Successfully");

            }

            // Clear form

            setName("");

            setEmail("");

            setCourse("");

            setEditId(null);


            // Refresh student list

            getStudents();

        } catch (error) {

            console.log(error);

        }

    };


    // 3. DELETE STUDENT

    const deleteStudent = async (id) => {

        try {

            await axios.delete(`${API}/${id}`);

            alert("Student Deleted Successfully");

            getStudents();

        } catch (error) {

            console.log(error);

        }

    };


    // 4. EDIT STUDENT

    const editStudent = (student) => {

        setEditId(student._id);

        setName(student.name);

        setEmail(student.email);

        setCourse(student.course);

    };


    return (

        <div className="container">

            <h1>Student Management System</h1>


            {/* FORM */}

            <form onSubmit={handleSubmit}>

                <input

                    type="text"

                    placeholder="Enter Name"

                    value={name}

                    onChange={(e) => setName(e.target.value)}

                    required

                />


                <input

                    type="email"

                    placeholder="Enter Email"

                    value={email}

                    onChange={(e) => setEmail(e.target.value)}

                    required

                />


                <input

                    type="text"

                    placeholder="Enter Course"

                    value={course}

                    onChange={(e) => setCourse(e.target.value)}

                    required

                />


                <button type="submit">

                    {editId ? "Update Student" : "Add Student"}

                </button>

            </form>


            <h2>Student List</h2>


            {/* DISPLAY STUDENTS */}

            <div>

                {students.map((student) => (

                    <div className="student-card" key={student._id}>

                        <h3>{student.name}</h3>

                        <p>Email: {student.email}</p>

                        <p>Course: {student.course}</p>


                        <button

                            onClick={() => editStudent(student)}

                        >

                            Edit

                        </button>


                        <button

                            onClick={() => deleteStudent(student._id)}

                        >

                            Delete

                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default App;