import styles from './MovieSection.module.css'

import Fieldset from '../fieldSet';
import InputText from '../inputText';
import Button from '../button';
import MovieList from '../movieList';

import { FaSearch } from 'react-icons/fa';
import useFetchMovies from '../../hooks/useFetchMovies';
import useFilterMovies from '../../hooks/useFilterMovies';

const MovieSection = () => {
    const { movies, isLoading, error } = useFetchMovies();
    const { searchTerm, handleSearch, setSearchTerm, filteredMovies } = useFilterMovies(movies)

    return (
        <main>
            <section className={styles.container}>
                <Fieldset variant="secondary">
                    <InputText value={searchTerm} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(event.target.value)} placeholder='Buscar filmes. . .' />
                    <Button onClick={handleSearch} variant='icon'>
                        <FaSearch />
                    </Button>
                </Fieldset>
                <h1 className={styles.titulo}>Em cartaz</h1>
                { isLoading && <p>Carregando. . . </p> }
                { error && <p className={styles.error}> { error } </p> }
                <MovieList movies={filteredMovies} />
            </section>
        </main>
    )
}

export default MovieSection
