import { useState, useEffect } from "react";
import axios from "../../shared/axios";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setCurrentUser } from "../../store/slice/authSlice";
import { Genre } from "../../shared/types";
import { toast } from "react-toastify";

const GenreSelector = () => {
    const { user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const [genres, setGenres] = useState<Genre[]>([]);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        axios.get("/genre/movie/list").then(res => {
            setGenres(res.data.genres);
        }).catch(err => console.error(err));
    }, []);

    const toggleGenre = (id: number) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(g => g !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const submit = async () => {
        if (selectedIds.length < 3) {
            toast.warn("Please select at least 3 genres!");
            return;
        }
        setLoading(true);
        try {
            await axios.post("/user/genres", { genreIds: selectedIds });
            // Update redux state
            if (user) {
                dispatch(setCurrentUser({ ...user, hasSelectedGenres: true }));
            }
            toast.success("Preferences saved!");
        } catch (e) {
            toast.error("Failed to save genres.");
        } finally {
            setLoading(false);
        }
    };

    if (!user || user.hasSelectedGenres) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
            <div className="bg-[#1a1a1a] p-8 rounded-2xl max-w-2xl w-full mx-4 shadow-2xl border border-gray-700 animate-slide-up">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-white mb-2">Welcome to MoonRecs! 🌙</h2>
                    <p className="text-gray-400">Select at least 3 genres you enjoy to personalize your feed.</p>
                </div>

                <div className="flex flex-wrap gap-3 justify-center mb-10 max-h-[40vh] overflow-y-auto px-2">
                    {genres.map(genre => (
                        <button
                            key={genre.id}
                            onClick={() => toggleGenre(genre.id)}
                            className={`px-5 py-2.5 rounded-full font-medium transition-all duration-200 border ${selectedIds.includes(genre.id)
                                    ? "bg-primary border-primary text-white shadow-lg scale-105"
                                    : "bg-dark-lighten border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white"
                                }`}
                        >
                            {genre.name}
                        </button>
                    ))}
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={submit}
                        disabled={loading}
                        className="px-12 py-3.5 bg-primary text-white font-bold rounded-full hover:bg-blue-600 transition-all shadow-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                    >
                        {loading ? "Personalizing..." : "Continue"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GenreSelector;
