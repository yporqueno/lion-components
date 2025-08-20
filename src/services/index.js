const parseMovies = ({ name, url, image, summary }) => {
	const { medium: picture } = image;

	return {
		name,
		url,
		picture,
		summary,
	};
};

// https://api.tvmaze.com/shows
export const getAllMovies = () => {
	return fetch('movies.json')
		.then(res => res.json())
		.then(data => {
			return data.map(parseMovies);
		})
		.catch(error => console.log(error));
};

export const getMoviesByName = name => {

};