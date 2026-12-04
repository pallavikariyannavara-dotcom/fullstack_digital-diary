import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function WriteDiary() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [mood, setMood] = useState("Happy");
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const [params] = useSearchParams();
    const id = params.get("id");

    useEffect(() => {
        if (!id) return;

        fetch("http://localhost:5000/api/entries", {
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) throw new Error("Could not load entries");
                return res.json();
            })
            .then(entries => {
                const entry = entries.find(item => item._id === id);

                if (entry) {
                    setTitle(entry.title);
                    setContent(entry.content);
                    setMood(entry.mood);
                }
            })
            .catch(err => setError(err.message));
    }, [id]);

    const saveEntry = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(
                id
                    ? `http://localhost:5000/api/entries/${id}`
                    : "http://localhost:5000/api/entries",
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        title,
                        content,
                        mood
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            navigate("/dashboard");

        } catch (err) {
            setError(err.message || "Unable to save diary");
        }
    };

    return (
        <div className="write-page">
            <div className="write-card">
                <h1>{id ? "Edit Your Diary ✏️" : "Dear Diary... 💗"}</h1>

                <p>Take a moment to write about your day.</p>

                <form onSubmit={saveEntry}>
                    <input
                        type="text"
                        placeholder="Give your day a title..."
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />

                    <label>How are you feeling today?</label>

                    <select
                        value={mood}
                        onChange={e => setMood(e.target.value)}
                    >
                        <option>Happy</option>
                        <option>Sad</option>
                        <option>Excited</option>
                        <option>Calm</option>
                        <option>Grateful</option>
                        <option>Stressed</option>
                    </select>

                    <textarea
                        placeholder="Write your thoughts here..."
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        required
                        rows="12"
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit">
                        Save My Diary ❤️
                    </button>

                    <button
                        type="button"
                        className="back-btn"
                        onClick={() => navigate("/dashboard")}
                    >
                        Back to Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
}

export default WriteDiary;