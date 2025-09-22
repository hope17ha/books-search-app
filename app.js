import express from 'express';
import hbs from 'hbs';
import path from 'path';
import fetch from 'node-fetch';

const app = express();
const port = 3000;

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes?q=';

app.set('view engine', 'hbs' );
app.set('views', './views');
app.use(express.urlencoded ({ extended: true }));
app.use(express.static('public'));

app.get('/', (req,res) => {
    res.render('index', {
        layout: path.join('layout', 'main')
    });
});

app.get('/search', async (req,res) => {
    const query = req.query.q;

    try {
        const response = await fetch(`${BASE_URL}${encodeURIComponent(query)}`);
        const data = await response.json();
        
        const books = data.items?.map(item =>{
            const bookInfo = item.volumeInfo;
            return {
                title: bookInfo.title,
                authors: bookInfo.authors,
                description: bookInfo.description,
                pageCount: bookInfo.pageCount,
                image: bookInfo.imageLinks?.thumbnail,
                link: bookInfo.infoLink

            }
        }) || [];

        res.render('results', { 
            books: books,
            layout: path.join('layout','main') 
        });

    } catch (error) {
        console.error('Error during fetch:', error);
        res.status(500).send('Server error');
  }
    }
)



app.listen(port, () => {
    console.log(`Server is listening on http://localhost:${port} ...`);
})

