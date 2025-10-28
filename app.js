// CONSTRUCTORS

//-- Contructor DOM function for main suggest movie
async function createSuggestMovie(movie) {
  if (!movie) {
    // Get movie container
    const $suggestMovie = document.querySelector("#suggestMovieContainer");
    const $suggestMovieInfo = $suggestMovie.querySelector(
      "#suggestMovieInfoWrapper"
    );

    // Create and insert backdrop image
    const $movieImage = document.createElement("img");
    $movieImage.src = "https://image.tmdb.org/t/p/w1920" + movie.backdrop_path;
    $movieImage.alt = movie.original_title;
    $suggestMovie.insertBefore($movieImage, $suggestMovieInfo);

    // show Adult Label
    if (movie.adult) {
      $suggestMovieInfo
        .querySelector("h4 #labelAdults")
        .classList.remove("sm:hidden");
    }

    // Edit genres labels
    let stringGenres = window.movieGenres
      .filter((genre) => movie.genre_ids.includes(genre.id))
      .map((genre) => genre.name)
      .join(", ");

    stringGenres = `${movie.vote_average.toFixed(
      1
    )} - ${movie.release_date.slice(0, 4)} - ${stringGenres}`;

    $suggestMovieInfo.querySelector("h4 #labelGenres").textContent =
      stringGenres;

    // Edit title
    $suggestMovieInfo.querySelector("h3").textContent = movie.title;

    // Edit description
    $suggestMovieInfo.querySelector("p").textContent = movie.overview;

    removeSkeleton($suggestMovie);
  }
}

//-- Contructor DOM function for any Basic Scroll Movie Component
async function createBasicScrollMovies(movies, idContainer) {
  if (movies && movies.length > 0) {
    // Get movies and template container
    const $basicScrollMoviesContainer = document.querySelector(
      `#${idContainer} .basicScrollMoviesScrollContainer`
    );
    const $basicScrollMovieTemplate =
      $basicScrollMoviesContainer.firstElementChild.cloneNode(true);

    $basicScrollMoviesContainer.innerHTML = "";

    movies.forEach((movie) => {
      const $basicScrollMovie = $basicScrollMovieTemplate.cloneNode(true);
      const $basicScrollMovieInfo = $basicScrollMovie.querySelector(
        ".basicScrollMoviesInfoWrapper"
      );

      // Create and insert backdrop image
      const $image = document.createElement("img");
      $image.src = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
      $image.alt = movie.original_title;
      $basicScrollMovie.insertBefore($image, $basicScrollMovieInfo);

      // show Adult Label
      if (movie.adult) {
        $basicScrollMovieInfo
          .querySelector("h4 .labelAdults")
          .classList.remove("sm:hidden");
      }

      // Edit genres labels
      let stringGenres = window.movieGenres
        .filter((genre) => movie.genre_ids.includes(genre.id))
        .map((genre) => genre.name)
        .join(", ");

      stringGenres = `${movie.release_date.slice(0, 4)} - ${stringGenres}`;

      $basicScrollMovieInfo.querySelector("h4 .labelGenres").textContent =
        stringGenres;

      // Change link url
      $basicScrollMovie.href = "/movie/index.html?id=" + movie.id;

      // Remove skeleton
      removeSkeleton($basicScrollMovie);

      // Insert in scroll container
      $basicScrollMoviesContainer.appendChild($basicScrollMovie);
    });
  }
}

//-- Contructor DOM function for main poster movie
async function createPosterMovie(movie) {
  if (movie) {
    // Get movie container
    const $posterMovie = document.querySelector("#posterMovie");
    const $posterMovieWrapper = $posterMovie.querySelector(
      "#posterMovieWrapper"
    );
    const $posterMovieContainer = $posterMovie.querySelector(
      "#posterMovieContainer"
    );
    const $posterMovieInfo = $posterMovie.querySelector(
      "#posterMovieInfoWrapper"
    );

    // Create and insert backdrop image for desktop and mobile
    const $movieImageDesktop = document.createElement("img");
    $movieImageDesktop.src =
      "https://image.tmdb.org/t/p/w1920" + movie.backdrop_path;
    $movieImageDesktop.alt = movie.original_title;
    const $movieImageMobile = $movieImageDesktop.cloneNode(true);
    $movieImageDesktop.setAttribute("id", "posterMovieBackground");
    $movieImageDesktop.classList.add("sm:hidden");
    $movieImageDesktop.classList.add("md:block");
    $movieImageMobile.classList.add("sm:block");
    $movieImageMobile.classList.add("md:hidden");
    $posterMovie.insertBefore($movieImageDesktop, $posterMovieWrapper);
    $posterMovieContainer.insertBefore($movieImageMobile, $posterMovieInfo);

    // show Adult Label
    if (movie.adult) {
      $posterMovieInfo
        .querySelector("h4 #labelAdults")
        .classList.remove("sm:hidden");
    }

    // Edit Rating Label
    const $labelRating = $posterMovieInfo.querySelector("h4 #labelRating");
    $labelRating.textContent = movie.vote_average.toFixed(1);
    $labelRating.classList.remove("sm:hidden");

    // Edit genres labels
    let stringGenres = movie.genres.map((genre) => genre.name).join(", ");

    stringGenres = `${movie.release_date.slice(0, 4)} - ${stringGenres}`;

    $posterMovieInfo.querySelector("h4 #labelGenres").textContent =
      stringGenres;

    // Edit title
    $posterMovieInfo.querySelector("h3").textContent = movie.title;

    // Edit description
    $posterMovieInfo.querySelector("p").textContent = movie.overview;

    removeSkeleton($posterMovie);
  }
}

// .CONSTRUCTORS

// LOADERS

//-- Loader for first section: Suggest, Most Viewed and Popular movies
async function loadPopularMovies() {
  let { results } = await getPopularMovies();
  const suggestMovie = results ? results[Math.floor(Math.random() * 10)] : null;
  const mostViewedMovies = results ? results.slice(0, 10) : null;
  const popularMovies = results ? results.slice(10, 20) : null;

  if (suggestMovie) {
    createSuggestMovie(suggestMovie);
  }
  if (mostViewedMovies) {
    createBasicScrollMovies(mostViewedMovies, "mostViewedMovies");
  }
  if (popularMovies) {
    createBasicScrollMovies(popularMovies, "popularMovies");
  }
}

//-- Loader for second section: Upcoming movies
async function loadUpcomingMovies() {
  let { results } = await getUpcomingMovies();
  const upcomingMovies = results ? results.slice(0, results.length) : null;

  if (upcomingMovies) {
    createBasicScrollMovies(upcomingMovies, "upcomingMovies");
  }
}

//-- Loader for second section: Upcoming movies
async function loadByGenreMovie(genres, containerId) {
  //genres = string[]
  //search genre in window.movieGenres and return its ids

  const genresIds = genres
    .map((genre) => {
      const genreObj = window.movieGenres.find(
        (g) => g.name.toLowerCase() === genre.toLowerCase()
      );
      return genreObj ? genreObj.id : null;
    })
    .filter((id) => id !== null)
    .join(",");

  let { results } = await getByGenreMovies(genresIds);
  const moviesByGenre = results ? results.slice(0, 10) : null;

  if (moviesByGenre) {
    createBasicScrollMovies(moviesByGenre, containerId);
  }
}

//-- Loader for Post Movie
async function loadPosterMovie(movieId) {
  if (!movieId) return null;
  let { data: movie } = await getPosterMovie(movieId);
  console.log(movie);

  if (movie) {
    createPosterMovie(movie);
    const genres = movie.genres.map((genre) => genre.name);

    loadByGenreMovie(genres, "similarMovies");
  }
}

// .LOADERS

// UTIL FUNCTIONS

//-- Remove the skeleton effectof an element
function removeSkeleton(parentElement) {
  const elements = parentElement.querySelectorAll('[data-skeleton="true"]');
  if (elements && elements.length > 0) {
    elements.forEach((el) => {
      el.removeAttribute("data-skeleton");
    });
  }

  parentElement.removeAttribute("data-skeleton");
}

//-- Fetcher function to get data from the api tmdb
async function getData(url, options) {
  const entriesOptions = Object.entries(options);

  let stringOptions = "";
  if (entriesOptions.length > 0) {
    stringOptions =
      "&" + entriesOptions.map(([key, value]) => `${key}=${value}`).join("&");
  }

  try {
    const res = await fetch(
      "https://api.themoviedb.org/3" +
        url +
        "?api_key=bf42acf712bba686cfff9820897f4edb&language=es-Co" +
        stringOptions
    );
    const data = await res.json();
    return {
      data,
      message: "",
      ok: true,
    };
  } catch (error) {
    return {
      data: null,
      message: error.message,
      ok: false,
    };
  }
}

//-- Fetch to get the movie genres
async function getGenresMovies() {
  const data = await getData("/genre/movie/list", {
    page: "1",
  });
  if (data.ok) {
    return data.data.genres;
  }
  return null;
}

//-- Fetch to get the popular movies
async function getPopularMovies() {
  const data = await getData("/movie/popular", {
    page: "1",
    include_adult: "true",
  });

  const { results: dataUpcoming } = await getUpcomingMovies();
  if (data.ok && dataUpcoming) {
    const { results: dataPopular } = data.data;

    return {
      ...data.data,
      ...{
        results: dataPopular.filter(
          (pop) => !dataUpcoming.some((upc) => upc.id === pop.id)
        ),
      },
    };
  }
  return null;
}

//-- Fetch to get the ucoming movies
async function getUpcomingMovies() {
  let data = await getData("/movie/upcoming", {
    page: "2",
  });

  if (data.ok) {
    dataSecond = await getData("/movie/upcoming", {
      page: "3",
    });
    if (dataSecond.ok) {
      data.data.results = data.data.results.concat(dataSecond.data.results);
      dataThird = await getData("/movie/upcoming", {
        page: "4",
      });
      if (dataThird.ok) {
        data.data.results = data.data.results.concat(dataThird.data.results);
      }
    }
  }

  if (data.ok) {
    const { results: dataUpcoming } = data.data;

    //sort by date ascending
    dataUpcoming.sort((a, b) => {
      const dateA = new Date(a.release_date);
      const dateB = new Date(b.release_date);
      return dateA - dateB;
    });

    return {
      ...data.data,
      ...{
        results: dataUpcoming.filter(
          (upc) => new Date(upc.release_date) >= new Date()
        ),
      },
    };
  }
  return null;
}

//-- Fetch to get the by movie genre
async function getByGenreMovies(genresId) {
  let data = await getData("/discover/movie", {
    page: "1",
    with_genres: genresId, // Genre ID for Animation
    sort_by: "popularity.desc",
  });

  if (data.ok) {
    return data.data;
  }
  return null;
}

//-- Fetch to get movie by Id
async function getPosterMovie(movieId) {
  const data = await getData(`/movie/${movieId}`, {
    page: "1",
  });

  if (data.ok) {
    return data;
  }
  return null;
}

// .UTIL FUNCTIONS
