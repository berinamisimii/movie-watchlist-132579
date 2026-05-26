import { useState } from 'react'
import { movies } from '../utils/movies'

function MoviesPage() {
    const [movieList, setMovieList] = useState(movies)
    const [title, setTitle] = useState('')
    const [director, setDirector] = useState('')
    const [genre, setGenre] = useState('')
    const [watched, setWatched] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()

        if (title.trim() === '' || director.trim() === '') {
            return
        }

        const newMovie = {
            id: Date.now(),
            title,
            director,
            genre,
            watched,
        }

        setMovieList([...movieList, newMovie])
        setTitle('')
        setDirector('')
        setGenre('')
        setWatched(false)
    }

    function toggleWatched(id) {
        setMovieList(
            movieList.map((movie) =>
                movie.id === id ? { ...movie, watched: !movie.watched } : movie
            )
        )
    }

    function deleteMovie(id) {
        setMovieList(movieList.filter((movie) => movie.id !== id))
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Movies</h1>

            <form onSubmit={handleSubmit} className="mb-8 grid gap-3 max-w-md">
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border rounded px-3 py-2"
                />

                <input
                    type="text"
                    placeholder="Director"
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                    className="border rounded px-3 py-2"
                />

                <input
                    type="text"
                    placeholder="Genre"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="border rounded px-3 py-2"
                />

                <label className="flex gap-2 items-center">
                    <input
                        type="checkbox"
                        checked={watched}
                        onChange={(e) => setWatched(e.target.checked)}
                    />
                    Watched
                </label>

                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Add Movie
                </button>
            </form>

            <div className="grid gap-4">
                {movieList.map((movie) => (
                    <div key={movie.id} className="border rounded p-4 shadow-sm">
                        <h2 className="text-xl font-bold">{movie.title}</h2>
                        <p>Director: {movie.director}</p>
                        <p>Genre: {movie.genre}</p>
                        <p>Watched: {movie.watched ? 'Yes' : 'No'}</p>

                        <div className="flex gap-3 mt-4">
                            <button
                                onClick={() => toggleWatched(movie.id)}
                                className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                            >
                                Toggle Watched
                            </button>

                            <button
                                onClick={() => deleteMovie(movie.id)}
                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage