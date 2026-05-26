import React from 'react';
import { Movies } from "./components/Movies";
import { SignUp } from './components/SignUp';

export default function App() {

    const movie1 = {
        title: "Kkk",
        year: 1234,
        genre: "Comedy"
    }

    const movie2 = {
        title: "Film 2",
        year: 2020,
        genre: "Action"
    }

    const movie3 = {
        title: "Film 3",
        year: 2018,
        genre: "Drama"
    }

    const movie4 = {
        title: "Film 4",
        year: 2015,
        genre: "Horror"
    }

    const movie5 = {
        title: "Film 5",
        year: 2010,
        genre: "Sci-Fi"
    }

    return(
        <div id='app'>

            <Movies movie={movie1}/>
            <Movies movie={movie2}/>
            <Movies movie={movie3}/>
            <Movies movie={movie4}/>
            <Movies movie={movie5}/>

            <hr/>

<SignUp />

        </div>
    )
}