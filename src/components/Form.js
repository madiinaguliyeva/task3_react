import React, { useState } from 'react'
import './Form.css'

export default function Form({ onRegister }) {

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const [faculty, setFaculty] = useState("IT");
    const [about, setAbout] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        onRegister({
            name: name,
            surname: surname,
            age: age,
            email: email,
            faculty: faculty,
            about: about
        });
    }

    return (
        <div className="form-box">
            <form onSubmit={handleSubmit}>
                <h1 className="form-title">Student Form</h1>

                <section>
                    <input
                        className="form-input"
                        placeholder='Enter name'
                        value={name}
                        onChange={(e) => {
                            const value = e.target.value;
                            setName(value);
                        }}
                    />
                </section>

                <section>
                    <input
                        className="form-input"
                        placeholder='Enter surname'
                        value={surname}
                        onChange={(e) => {
                            const value = e.target.value;
                            setSurname(value);
                        }}
                    />
                </section>

                <section>
                    <input
                        className="form-input"
                        placeholder='Enter age'
                        value={age}
                        onChange={(e) => {
                            const value = e.target.value;
                            setAge(value);
                        }}
                    />
                </section>

                <section>
                    <input
                        className="form-input"
                        placeholder='Enter email'
                        value={email}
                        onChange={(e) => {
                            const value = e.target.value;
                            setEmail(value);
                        }}
                    />
                </section>

                <section>
                    <select
                        className="form-input"
                        value={faculty}
                        onChange={(e) => {
                            const value = e.target.value;
                            setFaculty(value);
                        }}
                    >
                        <option value="IT">IT</option>
                        <option value="Business">Business</option>
                        <option value="Design">Design</option>
                    </select>
                </section>

                <section>
                    <textarea
                        className="form-input"
                        placeholder='About you'
                        value={about}
                        onChange={(e) => {
                            const value = e.target.value;
                            setAbout(value);
                        }}
                    >
                    </textarea>
                </section>

                <section>
                    <button className="register-btn" type='submit'>Register</button>
                </section>
            </form>
        </div>
    )
}