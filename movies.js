const movies = [
  { title: `Inception`, director: `Christopher Nolan`, yearReleased: 2010 },
  { title: `Spirited Away`, director: `Hayao Miyazaki`, yearReleased: 2001 },
  { title: `The Dark Knight`, director: `Christopher Nolan`, yearReleased: 2008 },
  { title: `Parasite`, director: `Bong Joon-ho`, yearReleased: 2019 }
];

// Use forEach to log the formatted message
movies.forEach((movie) => {
  console.log(`${movie.title} (${movie.yearReleased}) directed by ${movie.director}`);
});