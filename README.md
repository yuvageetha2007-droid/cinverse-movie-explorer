# 🎬 CineVerse – Movie Database

**CineVerse** is a modern and responsive Movie Database Web Application built using React.js and React Router. It allows users to explore movies, search for their favorite films, filter movies by genre, view detailed movie information, and save favorite movies.

## ✨ Features

- 🏠 **Home Page** – Explore popular and trending movies.
- 🔍 **Movie Search** – Search movies by title.
- 🎭 **Movie Categories** – Filter movies by different genres.
- 🎬 **Movie Details** – View movie posters, ratings, release dates, genres, and descriptions.
- ❤️ **Favorites** – Add and remove movies from your favorites list.
- 💾 **Local Storage** – Save favorite movies even after refreshing the browser.
- 🧭 **Navigation** – Navigate between pages using React Router.
- 📱 **Responsive Design** – Works on desktop, tablet, and mobile devices.

## 🛠️ Technologies Used

- React.js
- JavaScript
- React Router DOM
- HTML5
- CSS3
- React Hooks (useState, useEffect)
- Local Storage
- TMDB API (optional)

## 📂 Project Structure

```text
CineVerse/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── MovieCard.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Movies.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── Favorites.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   │
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── App.css
│
├── package.json
└── README.md
```

## 🚀 Installation and Setup

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd CineVerse
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open in browser**

```text
http://localhost:5173
```

## 🎯 React Router Pages

| Route | Description |
|---|---|
| `/` | Home Page |
| `/movies` | All Movies |
| `/movie/:id` | Movie Details |
| `/favorites` | Favorite Movies |
| `/about` | About Page |
| `*` | 404 Not Found |

## 💡 What I Learned

Through this project, I practiced:

- Building reusable React components.
- Implementing page navigation using React Router.
- Managing application state using React Hooks.
- Working with movie data and API integration.
- Implementing search and category filtering.
- Using Local Storage to save user preferences.
- Creating responsive web interfaces.

## 🔮 Future Improvements

- User authentication.
- Movie reviews and ratings.
- Watchlist functionality.
- Advanced movie recommendations.
- Improved API integration.

## 👩‍💻 Developer

Created with ❤️ using React.js.

**Project Name:** CineVerse – Movie Database

---

⭐ If you like this project, don't forget to give it a star!
