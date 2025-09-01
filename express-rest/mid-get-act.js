// HTTP GET Request

const express = require('express');
const app = express();

// Array for the GET method
const movies = [{
    id: 1,
    title: 'Superman'
},
{
    id: 2,
    title: 'Thor'
},
{
    id: 3,
    title: 'Iron Man'
}
];

app.get('/', (req, res) => {
    res.send('THIS IS MID-GET-ACT.JS!');
});

// Code to GET All Movies
app.get('/api/movies', (req, res) => {
    res.send(movies);
});

// Code to find specific movie
app.get('/api/movies/:id', (req, res) => {
    const movie = movies.find(h => h.id === parseInt(req.params.id));
    if (!movie) return res.status(404).send('The movie with the given ID was not found.');
    res.send(movie);
});

app.listen(4000, () => console.log('Listening on port 4000'));