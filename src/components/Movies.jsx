import React from "react";
import PropTypes from 'prop-types';

export const Movies = ({movie}) => {

    return(

        <div id='movies'>

            <h2>{movie.title}</h2>

            <p>Year: {movie.year}</p>

            <p>Genre: {movie.genre}</p>

            <hr/>

        </div>

    )
}

Movies.propTypes = {
    movie: PropTypes.object
}