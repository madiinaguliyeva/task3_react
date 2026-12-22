import React from 'react'
import './Info.css'

export default function Info({ student }) {
    return (
        <div className="info-box">
            {student ? (
                <div>
                    <h1 className="info-title">Student registered</h1>
                    <h3>Name : {student.name}</h3>
                    <h3>Surname : {student.surname}</h3>
                    <h3>Age : {student.age}</h3>
                    <h3>Email : {student.email}</h3>
                    <h3>Faculty : {student.faculty}</h3>
                    <h3>About : {student.about}</h3>
                </div>
            ) : (
                <h2>No student registered yet</h2>
            )}
        </div>
    )
}