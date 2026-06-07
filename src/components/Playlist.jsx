import songs from '../data/songs'

const Playlist = ({ currentIndex, setCurrentIndex }) => {
    return (
        <div className="playlist">
            <h3>Playlist</h3>

            {songs.map((song, index) => (
                <div
                    key={song.id}
                    className={`playlist-item ${index === currentIndex ? "active" : ''
                        }`}
                    onClick={() => setCurrentIndex(index)}
                >
                    <div className="cover">
                        <img src={song.cover} alt="" />
                    </div>
                    <div className="info">
                        <p>{song.title}</p>
                        <span>{song.artist}</span>
                    </div>

                </div>
            ))}
        </div>
    )
}

export default Playlist
