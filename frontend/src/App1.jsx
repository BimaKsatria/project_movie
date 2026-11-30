import React, { useMemo, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Link,
  NavLink,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";
import {
  Search,
  UserRound,
  Heart,
  Play,
  Star,
  Share2,
  Clock3,
  Film,
  Menu,
  X,
  LogOut,
  ArrowLeft,
} from "lucide-react";
import film1 from "../src/assets/film/film 1.jpg";
import film2 from "../src/assets/film/film 2.jpg";
import film3 from "../src/assets/film/film 3.jpg";
import film4 from "../src/assets/film/film 4.jpg";
import film5 from "../src/assets/film/film 5.jpg";
import film6 from "../src/assets/film/film 6.jpg";

const posters = [
  {
    id: 1,
    title: "No Time to Die",
    description: "", 
    duration: "1h 20m",
    year: 2012,
    genre: "Action • Adventure",
    rating: "7.3",
    image: film1,
    fallback:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
    trailer: "https://www.youtube.com/watch?v=...",
  },
  {
    id: 2,
    title: "The Lord of the Rings",
    description: "", 
    duration: "1h 20m",
    year: 2012,
    genre: "Fantasy • Adventure",
    rating: "8.9",
    image: film2,
  },
  {
    id: 3,
    title: "Guardians of the Galaxy",
    description: "", 
    duration: "1h 20m",
    year: 2012,
    genre: "Action • Sci-Fi",
    rating: "8.0",
    image: film3,
  },
  {
    id: 4,
    title: "The Godfather",
    description: "", 
    duration: "1h 20m",
    year: 2012,
    genre: "Crime • Drama",
    rating: "9.2",
    image: film4,
  },
  {
    id: 5,
    title: "The Lion King",
    description: "", 
    duration: "1h 20m",
    year: 2012,
    genre: "Animation • Adventure",
    rating: "6.8",
    image: film5,
  },
  {
    id: 6,
    title: "Avatar",
    description: "", 
    duration: "1h 20m",
    year: 2012,
    genre: "Sci-Fi • Adventure",
    rating: "7.9",
    image: film6,
  },
];
const cover =
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&auto=format&fit=crop&q=85";
const avatar =
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80";

function Brand() {
  return (
    <Link to="/home" className="brand">
      <img src="./src/assets/logo.png" alt="" />
      <span>
        <b>MOVIES</b>
        <small>Watch & Enjoy</small>
      </span>
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="topbar">
      <Brand />
      <button
        className="mobile-menu"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links show" : "nav-links"}>
        <NavLink to="/home">Home</NavLink>
        <NavLink to="/recent">Recent</NavLink>
        <NavLink to="/history">History</NavLink>
        <NavLink to="/saved">Saved</NavLink>
      </nav>
      <Link to="/profile" className="avatar-link">
        <img src={avatar} alt="Profile" />
      </Link>
    </header>
  );
}
function AuthLayout({ children }) {
  return (
    <main className="auth-screen">
      <section className="auth-card">
        <div className="auth-brand">
          <Link to="/home" className="brand">
            <span>
              <b>MOVIES</b>
              <small>Watch & Enjoy</small>
            </span>
          </Link>
          <img src="./src/assets/logo.png" alt="" />
        </div>
        {children}
      </section>
    </main>
  );
}
function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }
    localStorage.setItem(
      "eh-user",
      JSON.stringify({ name: email.split("@")[0], email }),
    );
    nav("/home");
  }
  return (
    <AuthLayout>
      <h1>LOGIN</h1>
      <form className="auth-form" onSubmit={submit}>
        <label className="input-wrap">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <UserRound size={15} />
        </label>
        <label className="input-wrap">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span>◉</span>
        </label>
        {error && <p className="error">{error}</p>}
        <p className="auth-switch">
          Don't have account yet? <Link to="/register">Register</Link>
        </p>
        <button className="primary-btn">LOGIN</button>
      </form>
    </AuthLayout>
  );
}
function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  function submit(e) {
    e.preventDefault();
    if (Object.values(form).some((v) => !v)) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Konfirmasi password tidak sama.");
      return;
    }
    localStorage.setItem(
      "eh-user",
      JSON.stringify({ name: form.name, email: form.email }),
    );
    nav("/home");
  }
  return (
    <AuthLayout>
      <h1>REGISTRATION</h1>
      <form className="auth-form" onSubmit={submit}>
        <label className="input-wrap">
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={change}
          />
          <UserRound size={15} />
        </label>
        <label className="input-wrap">
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={change}
          />
          <UserRound size={15} />
        </label>
        <label className="input-wrap">
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={change}
          />
          <span>◉</span>
        </label>
        <label className="input-wrap">
          <input
            name="confirm"
            type="password"
            placeholder="Confirm password"
            value={form.confirm}
            onChange={change}
          />
          <span>◉</span>
        </label>
        {error && <p className="error">{error}</p>}
        <p className="auth-switch">
          Have an account? <Link to="/login">Login</Link>
        </p>
        <button className="primary-btn">REGISTER</button>
      </form>
    </AuthLayout>
  );
}
function MovieCard({ movie, wide = false }) {
  return (
    <Link
      to={`/detail/${movie.id}`}
      className={wide ? "recommend-card" : "poster-card"}
    >
      {wide ? (
        <>
          <img src={movie.image} alt={movie.title} />
          <div>
            <h3>{movie.title}</h3>
            <small>
              ★ {movie.rating} <span>•</span> {movie.duration}
            </small>
          </div>
        </>
      ) : (
        <>
          <img src={movie.image} alt={movie.title} />
          <div className="poster-caption">
            <b>{movie.title}</b>
            <small>▶ {movie.duration}</small>
          </div>
        </>
      )}
    </Link>
  );
}
function Home() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      posters.filter((m) =>
        m.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <>
      <Header />
      <main className="page">
        <div className="searchbar">
          <input
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Search size={16} />
        </div>
        <section className="section">
          <div className="section-heading">
            <span>Most viewed</span>
          </div>
          <div className="poster-row">
            {filtered.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </section>
        <section className="recommendations">
          <div className="section-heading">
            <span>Recommendation for you</span>
          </div>
          <div className="recommend-grid">
            {filtered.slice(0, 4).map((m) => (
              <MovieCard key={m.id} movie={m} wide />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
function Detail() {
  const { id } = useParams();
  const movie = posters.find((m) => m.id === Number(id)) || posters[0];
  const [saved, setSaved] = useState(() =>
    JSON.parse(localStorage.getItem("eh-saved") || "[]").includes(movie.id),
  );
  const [rating, setRating] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);
  function toggle() {
    const list = JSON.parse(localStorage.getItem("eh-saved") || "[]");
    const next = saved
      ? list.filter((x) => x !== movie.id)
      : [...list, movie.id];
    localStorage.setItem("eh-saved", JSON.stringify(next));
    setSaved(!saved);
  }
  return (
    <>
      <Header />
      <main className="detail-page">
        <section className="detail-card">
          <div className="detail-copy">
            <h1>{movie.title}</h1>
            <small>
              ▶ {movie.duration} &nbsp; • &nbsp; {movie.genre}
            </small>
            <h4>Description</h4>
            <p>
              {movie.title} merupakan salah satu pilihan hiburan yang
              menghadirkan cerita menarik, karakter yang kuat, dan pengalaman
              visual yang berkesan. Jelajahi detail konten, tonton trailer,
              serta bagikan pendapat Anda bersama pengguna Entertainment Hub.
            </p>
            <p>
              Temukan informasi lengkap dan simpan konten favorit agar lebih
              mudah ditemukan kembali kapan saja.
            </p>
          </div>
          <img className="detail-image" src={movie.image} />
          <div className="detail-actions">
            <button className="watch-btn" onClick={() => setShowTrailer(true)}>
              <Play size={13} /> WATCH NOW
            </button>
            <div className="action-row">
              <button onClick={toggle}>
                <Heart size={13} fill={saved ? "#f45f65" : "none"} />
                {saved ? "SAVED" : "FAVORITE"}
              </button>
              <button onClick={() => setShowTrailer(true)}>
                <Play size={13} /> TRAILER
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("rating")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <Star size={13} /> RATINGS
              </button>
              <button
                onClick={() => navigator.clipboard?.writeText(location.href)}
              >
                <Share2 size={13} /> SHARE
              </button>
            </div>
          </div>
        </section>
        <section className="review-panel" id="rating">
          <h3>Ratings & Reviews</h3>
          <p>Give your rating</p>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                aria-label={`${n} stars`}
              >
                <Star
                  fill={n <= rating ? "#ffbd36" : "none"}
                  color={n <= rating ? "#ffbd36" : "#999"}
                />
              </button>
            ))}
          </div>
          <p className="muted">
            {rating
              ? `Your rating: ${rating}/5`
              : "No reviews yet. Be the first to rate this content."}
          </p>
        </section>
      </main>
      {showTrailer && (
        <div className="modal-backdrop" onClick={() => setShowTrailer(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowTrailer(false)}
            >
              ×
            </button>
            <div className="trailer-placeholder">
              <Play size={42} />
              <b>Trailer preview</b>
              <small>Connect a video URL from your content database.</small>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
function Profile({ savedOnly = false }) {
  const user = JSON.parse(
    localStorage.getItem("eh-user") ||
      '{"name":"Darlene Robertson","email":"sara.oruz@example.com"}',
  );
  const saved = JSON.parse(localStorage.getItem("eh-saved") || "[]");
  const items = posters.filter((m) => saved.includes(m.id));
  const nav = useNavigate();
  return (
    <>
      <Header />
      <main className="profile-page">
        <div className="profile-label">User Profile</div>
        <section
          className="profile-cover"
          style={{
            backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.48),rgba(0,0,0,.05)),url(${cover})`,
          }}
        >
          <img src={avatar} alt="User avatar" />
          <div>
            <h2>{user.name || "Darlene Robertson"}</h2>
            <small>Watch Movies & Enjoy</small>
          </div>
        </section>
        <section className="profile-panel">
          <div className="profile-tabs">
            <NavLink to="/profile">Personal</NavLink>
            <NavLink to="/saved">Saved</NavLink>
          </div>
          {savedOnly ? (
            <div className="saved-list">
              {items.length ? (
                items.map((m) => (
                  <div className="saved-item" key={m.id}>
                    <MovieCard movie={m} wide />
                    <button
                      onClick={() => {
                        const next = saved.filter((x) => x !== m.id);
                        localStorage.setItem("eh-saved", JSON.stringify(next));
                        nav("/saved", { replace: true });
                        window.location.reload();
                      }}
                    >
                      <Heart fill="#f45f65" color="#f45f65" />
                    </button>
                  </div>
                ))
              ) : (
                <p className="empty">
                  Belum ada konten favorit. Simpan konten dari halaman detail.
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="profile-fields">
                <label>
                  Name
                  <input defaultValue={user.name || "Darlene Robertson"} disabled />
                </label>
                <label>
                  Email
                  <input defaultValue={user.email || ""} disabled />
                </label>
                <label>
                  State
                  <input defaultValue="Indonesia" disabled />
                </label>
                <label>
                  Phone
                  <input defaultValue="+62 812 0000 0000" disabled />
                </label>
              </div>
              <button
                className="logout-btn"
                onClick={() => {
                  localStorage.removeItem("eh-user");
                  nav("/login");
                }}
              >
                <LogOut size={15} /> Logout
              </button>
            </>
          )}
        </section>
      </main>
    </>
  );
}
function Listing({ title }) {
  return (
    <>
      <Header />
      <main className="page listing">
        <h2>{title}</h2>
        <div className="recommend-grid">
          {posters.map((m) => (
            <MovieCard key={m.id} movie={m} wide />
          ))}
        </div>
      </main>
    </>
  );
}
function App() {
  const location = useLocation();
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/detail/:id" element={<Detail />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/saved" element={<Profile savedOnly />} />
      <Route path="/recent" element={<Listing title="Recently Added" />} />
      <Route path="/history" element={<Listing title="Watch History" />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
export default App;
