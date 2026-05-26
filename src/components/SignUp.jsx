import { useState } from 'react';

export const SignUp = () => {

    const [showTable, setShowTable] = useState(false);

    const [user, setUser] = useState({
        name: '',
        surname: '',
        email: '',
        password: '',
        age: ''
    });

    const handleChange = (event) => {

        setUser({
            ...user,
            [event.target.name]: event.target.value
        })

    }

    return(
        <div id='signup'>

            <h2>Sign Up Form</h2>

            <input 
                type='text'
                name='name'
                placeholder='Name'
                onChange={handleChange}
            />

            <br/>

            <input 
                type='text'
                name='surname'
                placeholder='Surname'
                onChange={handleChange}
            />

            <br/>

            <input 
                type='email'
                name='email'
                placeholder='Email'
                onChange={handleChange}
            />

            <br/>

            <input 
                type='password'
                name='password'
                placeholder='Password'
                onChange={handleChange}
            />

            <br/>

            <input 
                type='number'
                name='age'
                placeholder='Age'
                onChange={handleChange}
            />

            <br/>
            <br/>

            <button onClick={() => setShowTable(!showTable)}>

                Show / Hide Table

            </button>

            <br/>
            <br/>

            {showTable &&

                <table border="1">

                    <thead>

                        <tr>
                            <th>Name</th>
                            <th>Surname</th>
                            <th>Email</th>
                            <th>Password</th>
                            <th>Age</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td>{user.name}</td>
                            <td>{user.surname}</td>
                            <td>{user.email}</td>
                            <td>{user.password}</td>
                            <td>{user.age}</td>
                        </tr>

                    </tbody>

                </table>

            }

        </div>
    )
}