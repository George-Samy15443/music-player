import { createContext, useContext, useEffect, useState } from "react";

const MusicContext = createContext();

const songs = [
  {
    id: 1,
    title: "The Trail",
    artist: "Marcin Przybyłowicz",
    url: "/songs/01. The Trail.mp3",
    duration: "2:49",
  },
  {
    id: 2,
    title: "Geralt Of Rivia",
    artist: "Marcin Przybyłowicz",
    url: "/songs/02. Geralt Of Rivia.mp3",
    duration: "2:21",
  },
  {
    id: 3,
    title: "Eredin, King Of The Hunt",
    artist: "Marcin Przybyłowicz",
    url: "/songs/03. Eredin, King Of The Hunt.mp3",
    duration: "2:49",
  },
  {
    id: 4,
    title: "Wake Up, Ciri",
    artist: "Mikołaj Stroiński",
    url: "/songs/04. Wake Up, Ciri.mp3",
    duration: "1:34",
  },
  {
    id: 5,
    title: "Aen Seidhe",
    artist: "Mikołaj Stroiński",
    url: "/songs/05. Aen Seidhe.mp3",
    duration: "2:36",
  },
];

export const MusicProvider = ({ children }) => {
  const [allSongs, setAllSongs] = useState(songs);
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const savedPlaylists = localStorage.getItem("musicPlayerPlaylists")
    if(savedPlaylists){
      const playlists = JSON.parse(savedPlaylists);
      setPlaylists(playlists);
    }
  }, [])

  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlists))
    } else {
      localStorage.removeItem("musicPlayerPlaylists")
    }
  }, [playlists])

  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = prev === 0 ? allSongs.length - 1 : prev - 1;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist])
  };

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists(prev => prev.map(playlist => {
      if(playlist.id === playlistId){
        return {...playlist, songs: [...playlist.songs, song]}
      } else {
        return playlist;
      }
    }))
  }

  const deletePlaylist = (playlistId) => {
    setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId))
  }

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return (
    <MusicContext.Provider
      value={{
        nextTrack,
        prevTrack,
        duration,
        setDuration,
        formatTime,
        allSongs,
        currentTime,
        setCurrentTime,
        handlePlaySong,
        currentTrack,
        currentTrackIndex,
        play,
        pause,
        isPlaying,
        volume,
        setVolume,
        createPlaylist,
        playlists,
        addSongToPlaylist,
        setCurrentTrack,
        deletePlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
    const contextValue = useContext(MusicContext);
    if(!contextValue){
        throw new Error('UseMusic must be used inside of MusicProvider');
    }
    
    return contextValue
}