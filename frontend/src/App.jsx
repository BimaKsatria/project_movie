
import React, { useEffect, useMemo, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  Link,
  NavLink,
  useNavigate,
  useParams,
  Outlet,
} from "react-router-dom";

import {
  Search,
  UserRound,
  Heart,
  Play,
  Star,
  Share2,
  Menu,
  X,
  LogOut,
} from "lucide-react";

import { apiRequest, getList, getItem } from "./service/api";

import film1 from "./assets/film/film 1.jpg";

const fallbackImage = film1;

// =====================================================
// HELPER
// =====================================================

function normalizeContent(item) {
  if (!item || typeof item !== "object") return null;

  const rawId = item._id || item.id;
  const rawGenre = item.genre || item.genres;

  return {
    ...item,
    id: rawId ? String(rawId) : "",
    title: item.title || item.name || "Untitled",
    image:
      item.image ||
      item.imageUrl ||
      item.poster ||
      item.posterUrl ||
      item.fallback ||
      fallbackImage,
    duration: item.duration || item.runtime || "Duration unavailable",
    genre: Array.isArray(rawGenre)
      ? rawGenre.join(" • ")
      : rawGenre || "Uncategorized",
    rating: item.rating ?? item.averageRating ?? "N/A",
  };
}

// Mendukung favorite dengan field content yang ter-populate maupun ID biasa.
function getFavoriteContent(item) {
  if (!item || typeof item !== "object") return null;

  if (item.content && typeof item.content === "object") {
    return item.content;
  }

  if (item.contentId && typeof item.contentId === "object") {
    return item.contentId;
  }

  return null;
}

function getFavoriteContentId(item) {
  const content = getFavoriteContent(item);
  const id =
    content?._id ||
    content?.id ||
    (typeof item?.contentId === "string" ? item.contentId : null) ||
    (typeof item?.content === "string" ? item.content : null);

  return id ? String(id) : "";
}

// Mengubah URL YouTube biasa/pendek menjadi URL embed untuk iframe.
function getYoutubeEmbedUrl(url) {
  if (!url) return "";

  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }

    if (
      parsed.hostname.includes("youtube.com") &&
      parsed.pathname === "/watch"
    ) {
      const videoId = parsed.searchParams.get("v");
      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : url;
    }

    if (
      parsed.hostname.includes("youtube.com") &&
      parsed.pathname.startsWith("/embed/")
    ) {
      return url;
    }

    return url;
  } catch {
    return url;
  }
}

// =====================================================
// PROTECTED ROUTE
// =====================================================

function ProtectedRoute() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;

    async function verifySession() {
      const token = localStorage.getItem("eh-token");

      if (!token) {
        if (active) setStatus("guest");
        return;
      }

      try {
        const result = await apiRequest("/api/auth/me");

        if (!result?.user) {
          throw new Error("Session tidak valid");
        }

        localStorage.setItem(
          "eh-user",
          JSON.stringify(result.user)
        );

        if (active) {
          setStatus("authenticated");
        }
      } catch (error) {
        localStorage.removeItem("eh-token");
        localStorage.removeItem("eh-user");

        if (active) {
          setStatus("guest");
        }
      }
    }

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <main className="page">
        <p>Memeriksa autentikasi...</p>
      </main>
    );
  }

  if (status === "guest") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

// =====================================================
// BRAND
// =====================================================

function Brand() {
  return (
    <Link to="/home" className="brand">
      <span>
        <b>MOVIES</b>
        <small>Watch & Enjoy</small>
      </span>
    </Link>
  );
}

// =====================================================
// HEADER
// =====================================================

function Header() {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  function logout() {
    localStorage.removeItem("eh-token");
    localStorage.removeItem("eh-user");

    nav("/login", { replace: true });
  }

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
        <NavLink to="/home" onClick={() => setOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/recent" onClick={() => setOpen(false)}>
          Recent
        </NavLink>

        <NavLink to="/history" onClick={() => setOpen(false)}>
          History
        </NavLink>

        <NavLink to="/saved" onClick={() => setOpen(false)}>
          Saved
        </NavLink>
      </nav>

      <div className="header-actions">
        <Link to="/profile" className="avatar-link">
          <span>Profile</span>
        </Link>

        <button
          className="header-logout"
          onClick={logout}
          title="Logout"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  );
}

// =====================================================
// AUTH LAYOUT
// =====================================================

function AuthLayout({ children }) {
  return (
    <main className="auth-screen">
      <section className="auth-card">
        <div className="auth-brand">
          <Brand />
        </div>

        {children}
      </section>
    </main>
  );
}

// =====================================================
// LOGIN
// =====================================================

function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!result.token || !result.user) {
        throw new Error("Respons login tidak lengkap.");
      }

      localStorage.setItem("eh-token", result.token);

      localStorage.setItem(
        "eh-user",
        JSON.stringify(result.user)
      );

      nav("/home", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
            required
          />

          <UserRound size={15} />
        </label>

        <label className="input-wrap">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <p className="auth-switch">
          Don't have account yet?{" "}
          <Link to="/register">Register</Link>
        </p>

        <button className="primary-btn" disabled={loading}>
          {loading ? "LOADING..." : "LOGIN"}
        </button>
      </form>
    </AuthLayout>
  );
}

// =====================================================
// REGISTER
// =====================================================

function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function change(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submit(e) {
    e.preventDefault();

    setError("");

    if (form.password !== form.confirm) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }

    setLoading(true);

    try {
      const result = await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      if (!result.token || !result.user) {
        throw new Error("Respons registrasi tidak lengkap.");
      }

      localStorage.setItem("eh-token", result.token);

      localStorage.setItem(
        "eh-user",
        JSON.stringify(result.user)
      );

      nav("/home", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
            required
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
            required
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
            required
          />
        </label>

        <label className="input-wrap">
          <input
            name="confirm"
            type="password"
            placeholder="Confirm password"
            value={form.confirm}
            onChange={change}
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <p className="auth-switch">
          Have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

        <button className="primary-btn" disabled={loading}>
          {loading ? "LOADING..." : "REGISTER"}
        </button>
      </form>
    </AuthLayout>
  );
}

// =====================================================
// MOVIE CARD
// =====================================================

function MovieCard({ movie, wide = false }) {
  if (!movie?.id) return null;

  return (
    <Link
      to={`/detail/${movie.id}`}
      className={wide ? "recommend-card" : "poster-card"}
    >
      <img
        src={movie.image}
        alt={movie.title}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackImage;
        }}
      />

      {wide ? (
        <div>
          <h3>{movie.title}</h3>

          <small>
            ★ {movie.rating} • {movie.duration}
          </small>
        </div>
      ) : (
        <div className="poster-caption">
          <b>{movie.title}</b>
          <small>▶ {movie.duration}</small>
        </div>
      )}
    </Link>
  );
}

// =====================================================
// HOME
// =====================================================

function Home() {
  const [contents, setContents] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const result = await apiRequest("/api/contents");

        if (active) {
          setContents(
            getList(result, "contents")
              .map(normalizeContent)
              .filter((item) => item?.id)
          );
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return contents.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [contents, query]);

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

        {loading && <p>Loading contents...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <>
            <section className="section">
              <div className="section-heading">
                <span>Most viewed</span>
              </div>

              <div className="poster-row">
                {filtered.map((item) => (
                  <MovieCard key={item.id} movie={item} />
                ))}
              </div>

              {filtered.length === 0 && (
                <p>No content found.</p>
              )}
            </section>

            <section className="recommendations">
              <div className="section-heading">
                <span>Recommendation for you</span>
              </div>

              <div className="recommend-grid">
                {filtered.slice(0, 4).map((item) => (
                  <MovieCard
                    key={item.id}
                    movie={item}
                    wide
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}

// =====================================================
// DETAIL
// =====================================================

function Detail() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [saved, setSaved] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [error, setError] = useState("");

  async function loadDetail() {
    const result = await apiRequest(`/api/contents/${id}`);

    setMovie(
      normalizeContent(getItem(result, "content"))
    );
  }

  async function loadReviews() {
    try {
      const result = await apiRequest(`/api/reviews/${id}`);

      setReviews(getList(result, "reviews"));
    } catch (err) {
      console.error("Gagal memuat review:", err);
    }
  }

  async function loadFavoriteStatus() {
    try {
      const result = await apiRequest("/api/favorites");

      const favorites = getList(result, "favorites");

      setSaved(
        favorites.some(
          (item) => getFavoriteContentId(item) === String(id)
        )
      );
    } catch (err) {
      console.error("Gagal memuat favorite:", err);
    }
  }

  useEffect(() => {
    async function load() {
      setError("");
      setMovie(null);

      try {
        await loadDetail();
        await loadReviews();
        await loadFavoriteStatus();
      } catch (err) {
        setError(err.message);
      }
    }

    load();
  }, [id]);

  async function toggleFavorite() {
    try {
      if (saved) {
        await apiRequest(`/api/favorites/${id}`, {
          method: "DELETE",
        });

        setSaved(false);
      } else {
        await apiRequest("/api/favorites", {
          method: "POST",
          body: JSON.stringify({
            contentId: id,
          }),
        });

        setSaved(true);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function submitReview() {
    try {
      if (!rating) {
        setError("Pilih rating terlebih dahulu.");
        return;
      }

      await apiRequest(`/api/reviews/${id}`, {
        method: "POST",
        body: JSON.stringify({
          rating,
          comment,
        }),
      });

      setComment("");
      setRating(0);
      setError("");

      await loadReviews();
      await loadDetail();
    } catch (err) {
      setError(err.message);
    }
  }

  if (error && !movie) {
    return (
      <>
        <Header />

        <main className="page">
          <p className="error">{error}</p>
          <Link to="/home">Back to Home</Link>
        </main>
      </>
    );
  }

  if (!movie) {
    return (
      <>
        <Header />

        <main className="page">
          <p>Loading detail...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="detail-page">
        <section className="detail-card">
          <div className="detail-copy">
            <h1>{movie.title}</h1>

            <small>
              ▶ {movie.duration} • {movie.genre} • {movie.year || ""}
            </small>

            <h4>Description</h4>

            <p>
              {movie.description ||
                "Belum ada deskripsi untuk konten ini."}
            </p>
          </div>

          <img
            className="detail-image"
            src={movie.image}
            alt={movie.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackImage;
            }}
          />

          <div className="detail-actions">
            <button
              className="watch-btn"
              onClick={() => setShowTrailer(true)}
            >
              <Play size={13} /> WATCH NOW
            </button>

            <div className="action-row">
              <button onClick={toggleFavorite}>
                <Heart
                  size={13}
                  fill={saved ? "#f45f65" : "none"}
                />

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
                onClick={() =>
                  navigator.clipboard?.writeText(location.href)
                }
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
            {[1, 2, 3, 4, 5].map((number) => (
              <button
                key={number}
                onClick={() => setRating(number)}
              >
                <Star
                  fill={number <= rating ? "#ffbd36" : "none"}
                  color={number <= rating ? "#ffbd36" : "#999"}
                />
              </button>
            ))}
          </div>

          <textarea
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />

          <button
            className="primary-btn"
            onClick={submitReview}
          >
            SUBMIT REVIEW
          </button>

          {error && <p className="error">{error}</p>}

          <h3>Reviews</h3>

          {reviews.length === 0 && (
            <p>No reviews yet.</p>
          )}

          {reviews.map((review) => (
            <div key={review._id} className="review-item">
              <b>{review.user?.name || "User"}</b>

              <p>★ {review.rating}/5</p>

              <p>{review.comment}</p>
            </div>
          ))}
        </section>
      </main>

      {showTrailer && (
        <div
          className="modal-backdrop"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowTrailer(false)}
            >
              ×
            </button>

            {movie.trailer ? (
              <iframe
                width="100%"
                height="315"
                src={getYoutubeEmbedUrl(movie.trailer)}
                title={`${movie.title} trailer`}
                allowFullScreen
              />
            ) : (
              <div className="trailer-placeholder">
                <Play size={42} />

                <b>Trailer belum tersedia</b>

                <small>
                  Tambahkan URL trailer pada data konten.
                </small>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// =====================================================
// PROFILE AND SAVED
// =====================================================

function Profile({ savedOnly = false }) {
  const nav = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("eh-user") || "{}"
      );
    } catch {
      return {};
    }
  });

  const [saved, setSaved] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const result = await apiRequest("/api/auth/me");

        if (active) {
          const profile = getItem(result, "user");

          setUser(profile);

          localStorage.setItem(
            "eh-user",
            JSON.stringify(profile)
          );
        }

        if (savedOnly) {
          const favoriteResult = await apiRequest(
            "/api/favorites"
          );

          const favorites = getList(
            favoriteResult,
            "favorites"
          );

          if (active) {
            setSaved(
              favorites
                .map((item) =>
                  normalizeContent(getFavoriteContent(item) || item)
                )
                .filter((item) => item?.id)
            );
          }
        }
      } catch (err) {
        if (active) setError(err.message);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [savedOnly]);

  function logout() {
    localStorage.removeItem("eh-token");
    localStorage.removeItem("eh-user");

    nav("/login", { replace: true });
  }

  async function removeFavorite(id) {
    try {
      await apiRequest(`/api/favorites/${id}`, {
        method: "DELETE",
      });

      setSaved((current) =>
        current.filter((movie) => movie.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <Header />

      <main className="profile-page">
        <div className="profile-label">
          User Profile
        </div>

        <section className="profile-cover">
          <div>
            <h2>{user.name || "User"}</h2>
            <small>Watch Movies & Enjoy</small>
          </div>
        </section>

        <section className="profile-panel">
          <div className="profile-tabs">
            <NavLink to="/profile">Personal</NavLink>
            <NavLink to="/saved">Saved</NavLink>
          </div>

          {error && <p className="error">{error}</p>}

          {savedOnly ? (
            <div className="saved-list">
              {saved.length > 0 ? (
                saved.map((item) => (
                  <div
                    className="saved-item"
                    key={item.id}
                  >
                    <MovieCard movie={item} wide />

                    <button
                      onClick={() =>
                        removeFavorite(item.id)
                      }
                    >
                      <Heart
                        fill="#f45f65"
                        color="#f45f65"
                      />
                    </button>
                  </div>
                ))
              ) : (
                <p className="empty">
                  Belum ada konten favorit.
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="profile-fields">
                <label>
                  Name

                  <input
                    value={user.name || ""}
                    disabled
                  />
                </label>

                <label>
                  Email

                  <input
                    value={user.email || ""}
                    disabled
                  />
                </label>
              </div>

              <button
                className="logout-btn"
                onClick={logout}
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

// =====================================================
// LISTING
// =====================================================

function Listing({ title }) {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const result = await apiRequest("/api/contents");

        if (active) {
          setContents(
            getList(result, "contents")
              .map(normalizeContent)
              .filter((item) => item?.id)
          );
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Header />

      <main className="page listing">
        <h2>{title}</h2>

        {loading && <p>Loading contents...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="recommend-grid">
            {contents.map((item) => (
              <MovieCard
                key={item.id}
                movie={item}
                wide
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

// =====================================================
// APP ROUTES
// =====================================================

function App() {
  return (
    <Routes>
      {/* Public routes */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Protected routes */}

      <Route element={<ProtectedRoute />}>
        <Route
          path="/"
          element={<Navigate to="/home" replace />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/detail/:id"
          element={<Detail />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/saved"
          element={<Profile savedOnly />}
        />

        <Route
          path="/recent"
          element={<Listing title="Recently Added" />}
        />

        <Route
          path="/history"
          element={<Listing title="Watch History" />}
        />
      </Route>

      {/* Unknown routes */}

      <Route
        path="*"
        element={<Navigate to="/home" replace />}
      />
    </Routes>
  );
}

export default App;