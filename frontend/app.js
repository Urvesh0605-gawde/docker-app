var express = require('express');
var app = express();

app.set('view engine', 'ejs');

const URL = process.env.URLbackend_url || 'http://localhost:8000/api';

const fetch = (...args) => 
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

app.get('/', async function (req, res) {
    const options = {
        method: 'GET',
    };

    // First log using .then().catch()
    fetch(URL, options)
        .then(response => response.json())
        .then(json => console.log(json))
        .catch(err => console.error('error:' + err));

    // Then use async/await to fetch and render
    try {
        const response = await fetch(URL, options);
        const data = await response.json();
        res.render('index', { data: data });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Internal Server Error');
    }
});

app.listen(3000, function () {
    console.log('App listening on port 3000!');
});
