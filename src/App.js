import React, { useState } from 'react'
import Form from './components/Form'
import Info from './components/Info'

export default function App() {

    const [student, setStudent] = useState(null);

    const handleRegister = (data) => {
        setStudent(data);
    }

    return (
        <div style={{ display: "flex" }}>
            <Form onRegister={handleRegister} />
            <Info student={student} />
        </div>
    )
}