
import { useState, useEffect } from 'react';
import axios from '../../shared/axios';
import { useAppSelector } from '../../store/hooks';
import { toast } from 'react-toastify';
import { Item, DetailMovie, Video } from '../../shared/types';
import Title from '../../components/Common/Title';
import { FaPlus, FaSearch, FaTimes, FaCloudDownloadAlt } from 'react-icons/fa';

const AdminDashboard = () => {
    const { user } = useAppSelector(state => state.auth);
    const [movies, setMovies] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);

    // Modal States
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Form Data
    const [formData, setFormData] = useState({
        title: '',
        year: new Date().getFullYear(),
        synopsis: '',
        poster_path: '',
        backdrop_path: '',
        video_key: '',
        genres: [] as number[]
    });

    // API Search Data
    const [tmdbKey, setTmdbKey] = useState(localStorage.getItem('tmdb_key') || '');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Item[]>([]);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        if (user?.role === 'admin') fetchMovies();
    }, [user]);

    const fetchMovies = async () => {
        try {
            const res = await axios.get('/admin/movies');
            setMovies(res.data.results);
        } catch (e) {
            console.error(e);
            toast.error("Failed to load movies");
        } finally { setLoading(false); }
    };

    const deleteMovie = async (id: number | string) => {
        if (!window.confirm("Delete this movie?")) return;
        try {
            await axios.delete(`/movie/${id}`);
            setMovies(movies.filter(m => m.id !== id));
            toast.success("Deleted successfully");
        } catch (e) {
            toast.error("Failed to delete");
        }
    };

    const handleSaveMovie = async () => {
        if (!formData.title) return toast.error("Title is required");
        try {
            await axios.post('/movie', formData);
            toast.success("Movie saved!");
            setIsFormOpen(false);
            fetchMovies();
            // Reset form
            setFormData({
                title: '',
                year: new Date().getFullYear(),
                synopsis: '',
                poster_path: '',
                backdrop_path: '',
                video_key: '',
                genres: []
            });
        } catch (e) {
            console.error(e);
            toast.error("Failed to save movie");
        }
    };

    const handleSearchTMDB = async () => {
        if (!tmdbKey) return toast.error("Please enter a TMDB API Key");
        if (!searchQuery) return toast.error("Enter a search query");

        localStorage.setItem('tmdb_key', tmdbKey);
        setSearching(true);
        try {
            // Direct call to TMDB API (Client-side)
            const resp = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=${tmdbKey}&query=${encodeURIComponent(searchQuery)}`);
            const data = await resp.json();
            if (data.results) {
                setSearchResults(data.results);
            } else {
                toast.error(data.status_message || "Error searching TMDB");
            }
        } catch (e) {
            toast.error("Failed to search TMDB");
        } finally {
            setSearching(false);
        }
    };

    const selectTMDBMovie = async (movie: Item) => {
        try {
            // Fetch full details for tagline/runtime if needed, and videos
            const detailResp = await fetch(`https://api.themoviedb.org/3/movie/${movie.id}?api_key=${tmdbKey}&append_to_response=videos`);
            const detailData = await detailResp.json();

            const trailer = detailData.videos?.results?.find((v: Video) => v.type === "Trailer" && v.site === "YouTube")?.key || "";

            setFormData({
                title: movie.title || movie.name || '',
                year: (movie.release_date ? parseInt(movie.release_date.split('-')[0]) : new Date().getFullYear()),
                synopsis: movie.overview || '',
                poster_path: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '',
                backdrop_path: movie.backdrop_path ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}` : '',
                video_key: trailer,
                genres: movie.genre_ids || []
            });

            setIsSearchOpen(false);
            setIsFormOpen(true);
            toast.info("Form checked with TMDB data. Please review and save.");

        } catch (e) {
            console.log(e);
            setTimeout(() => {
                // Fallback if detail fetch fails
                setFormData({
                    title: movie.title || movie.name || '',
                    year: (movie.release_date ? parseInt(movie.release_date.split('-')[0]) : new Date().getFullYear()),
                    synopsis: movie.overview || '',
                    poster_path: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '',
                    backdrop_path: movie.backdrop_path ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}` : '',
                    video_key: '',
                    genres: movie.genre_ids || []
                });
                setIsSearchOpen(false);
                setIsFormOpen(true);
            }, 500);
        }
    };

    if (user?.role !== 'admin') return <div className="text-white p-10 text-center"><h1>Access Denied</h1></div>;

    return (
        <div className="flex flex-col gap-5 px-[4vw] md:px-[2vw] py-10 min-h-screen text-white relative">
            <Title value="Admin Dashboard" />
            <h1 className="text-3xl font-bold mb-5">Admin Dashboard</h1>

            {/* Main Content */}
            <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-700">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">Manage Movies</h2>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setIsFormOpen(true)}
                            className="flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600 transition border border-gray-500"
                        >
                            <FaPlus /> Manual Entry
                        </button>
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="flex items-center gap-2 bg-primary px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                            <FaCloudDownloadAlt /> Import via API
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-gray-300">
                        <thead>
                            <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs tracking-wider">
                                <th className="p-4">Title</th>
                                <th className="p-4">ID</th>
                                <th className="p-4">Year</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {movies.map(m => (
                                <tr key={m.id} className="hover:bg-white/5 transition">
                                    <td className="p-4 font-medium text-white flex items-center gap-3">
                                        {m.poster_path && <img src={m.poster_path.startsWith('http') ? m.poster_path : `https://image.tmdb.org/t/p/w200${m.poster_path}`} className="w-8 h-12 object-cover rounded" alt="" />}
                                        {m.title || m.original_title}
                                    </td>
                                    <td className="p-4 font-mono text-sm text-gray-500">{m.id}</td>
                                    <td className="p-4">{m.release_date?.split('-')[0] || (m as any).annee || m.first_air_date?.split('-')[0]}</td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => deleteMovie(m.id)}
                                            className="px-3 py-1 bg-red-500/10 text-red-500 rounded hover:bg-red-500 hover:text-white transition text-sm"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {movies.length === 0 && !loading && <p className="p-5 text-center text-gray-400">No movies found.</p>}
                    {loading && <p className="p-5 text-center">Loading...</p>}
                </div>
            </div>

            {/* FORM MODAL */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto">
                    <div className="bg-[#1f1f1f] w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-700 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center p-6 border-b border-gray-700 sticky top-0 bg-[#1f1f1f] z-10">
                            <h2 className="text-2xl font-bold">Add/Edit Movie</h2>
                            <button onClick={() => setIsFormOpen(false)} className="text-gray-400 hover:text-white"><FaTimes size={24} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Title</label>
                                    <input
                                        type="text"
                                        className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 focus:border-primary focus:outline-none"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Year</label>
                                    <input
                                        type="number"
                                        className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 focus:border-primary focus:outline-none"
                                        value={formData.year}
                                        onChange={e => setFormData({ ...formData, year: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Synopsis</label>
                                <textarea
                                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 h-24 focus:border-primary focus:outline-none"
                                    value={formData.synopsis}
                                    onChange={e => setFormData({ ...formData, synopsis: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Poster URL (Full HTTPS Link)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 focus:border-primary focus:outline-none"
                                        value={formData.poster_path}
                                        onChange={e => setFormData({ ...formData, poster_path: e.target.value })}
                                        placeholder="https://image.tmdb.org/..."
                                    />
                                    {formData.poster_path && <img src={formData.poster_path} alt="Preview" className="h-10 w-auto rounded border border-gray-600" />}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Backdrop URL</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 focus:border-primary focus:outline-none"
                                    value={formData.backdrop_path}
                                    onChange={e => setFormData({ ...formData, backdrop_path: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">YouTube Trailer Key (e.g. d9MywbfFWHk)</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 focus:border-primary focus:outline-none"
                                    value={formData.video_key}
                                    onChange={e => setFormData({ ...formData, video_key: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-700 flex justify-end gap-3 sticky bottom-0 bg-[#1f1f1f]">
                            <button onClick={() => setIsFormOpen(false)} className="px-4 py-2 rounded text-gray-300 hover:text-white">Cancel</button>
                            <button onClick={handleSaveMovie} className="px-6 py-2 bg-primary rounded hover:bg-blue-600 font-medium">Save Movie</button>
                        </div>
                    </div>
                </div>
            )}

            {/* API SEARCH MODAL */}
            {isSearchOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                    <div className="bg-[#1f1f1f] w-full max-w-xl rounded-2xl shadow-2xl border border-gray-700 max-h-[80vh] flex flex-col">
                        <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                            <h2 className="text-xl font-bold flex items-center gap-2"><FaCloudDownloadAlt /> Import from TMDB</h2>
                            <button onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-white"><FaTimes size={20} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">TMDB API Key (v3)</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#2a2a2a] border border-gray-700 rounded p-2 text-sm focus:border-primary focus:outline-none"
                                    value={tmdbKey}
                                    onChange={e => setTmdbKey(e.target.value)}
                                    placeholder="Enter your TMDB API Key..."
                                />
                                <p className="text-xs text-gray-500 mt-1">Saved locally for convenience.</p>
                            </div>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    className="flex-grow bg-[#2a2a2a] border border-gray-700 rounded p-2 focus:border-primary focus:outline-none"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    placeholder="Search Query (e.g. Matrix)"
                                    onKeyDown={e => e.key === 'Enter' && handleSearchTMDB()}
                                />
                                <button onClick={handleSearchTMDB} disabled={searching} className="bg-primary px-4 rounded hover:bg-blue-600 disabled:opacity-50">
                                    <FaSearch />
                                </button>
                            </div>

                            <div className="h-64 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                                {searching && <p className="text-center text-gray-500 py-4">Searching...</p>}
                                {!searching && searchResults.length === 0 && <p className="text-center text-gray-600 py-4">No results.</p>}
                                {searchResults.map(res => (
                                    <div key={res.id} onClick={() => selectTMDBMovie(res)} className="flex items-center gap-3 p-2 hover:bg-white/10 rounded cursor-pointer transition border border-transparent hover:border-gray-600">
                                        <img
                                            src={res.poster_path ? `https://image.tmdb.org/t/p/w200${res.poster_path}` : 'https://via.placeholder.com/50x75?text=No+Img'}
                                            className="w-10 h-14 object-cover rounded bg-gray-800"
                                            alt=""
                                        />
                                        <div>
                                            <p className="font-medium text-white">{res.title || res.name}</p>
                                            <p className="text-xs text-gray-400">{res.release_date?.split('-')[0] || res.first_air_date?.split('-')[0]}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};


export default AdminDashboard;
