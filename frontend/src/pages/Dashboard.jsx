import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
    const [entries, setEntries] = useState([]);
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const loadEntries = async () => {
        try {
            const response = await fetch(
                "http://localhost:5000/api/entries",
                { credentials: "include" }
            );

            if (response.status === 401) {
                navigate("/");
                return;
            }

            if (!response.ok) {
                throw new Error("Unable to load entries");
            }

            const data = await response.json();
            setEntries(data);

        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        const savedName = sessionStorage.getItem("diaryName");
        if (savedName) setUser(savedName);
        loadEntries();
    }, []);

    const logout = async () => {
        await fetch("http://localhost:5000/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        sessionStorage.removeItem("diaryName");
        navigate("/");
    };

    const deleteEntry = async (id) => {
        if (!window.confirm("Delete this diary entry?")) return;

        const response = await fetch(
            `http://localhost:5000/api/entries/${id}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        if (response.ok) {
            setEntries(entries.filter(entry => entry._id !== id));
        } else {
            setError("Could not delete entry");
        }
    };

    return (
        <div className="dashboard">
            <nav className="navbar">
                <h2>My Diary 📖</h2>
                <button onClick={logout}>Logout</button>
            </nav>

            <section className="welcome">
                <h1>Hello, {user || "Dear Writer"}! 🌷</h1>
                <p>Every day is a new page in your story.</p>

                <Link to="/write" className="write-btn">
                    + Write New Entry
                </Link>
            </section>

            <section className="entries">
                <h2>My Journal Entries</h2>

                {error && <p className="error">{error}</p>}

                {entries.length === 0 ? (
                    <p>No diary entries yet. Start writing today!</p>
                ) : (
                    <div className="entry-grid">
                        {entries.map(entry => (
                            <div className="entry-card" key={entry._id}>
                                <span>{entry.mood} 😊</span>

                                <h3>{entry.title}</h3>

                                <small>
                                    {new Date(entry.date).toLocaleDateString()}
                                </small>

                                <p>{entry.content}</p>

                                <div className="entry-actions">
                                    <button onClick={() =>
                                        navigate(`/write?id=${entry._id}`)
                                    }>
                                        Edit
                                    </button>

                                    <button onClick={() =>
                                        deleteEntry(entry._id)
                                    }>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Dashboard;