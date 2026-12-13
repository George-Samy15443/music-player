import { useState } from "react"

const songs = [
    {
        id: 1,
        title: 'The Trail',
        artist: 'Marcin Przybyłowicz',
        url: '/songs/01. The Trail.mp3',
        duration: '2:49',
    },
    {
        id: 2,
        title: 'Geralt Of Rivia',
        artist: 'Marcin Przybyłowicz',
        url: '/songs/02. Geralt Of Rivia.mp3',
        duration: '2:21',
    },
    {
        id: 3,
        title: 'Eredin, King Of The Hunt',
        artist: 'Marcin Przybyłowicz',
        url: '/songs/03. Eredin, King Of The Hunt.mp3',
        duration: '2:49',
    },
    {
        id: 4,
        title: 'Wake Up, Ciri',
        artist: 'Mikołaj Stroiński',
        url: '/songs/04. Wake Up, Ciri.mp3',
        duration: '1:34',
    },
    {
        id: 5,
        title: 'Aen Seidhe',
        artist: 'Mikołaj Stroiński',
        url: '/songs/05. Aen Seidhe.mp3',
        duration: '2:36',
    },
]

export const useMusic = () => {
    const [allSongs, setAllSongs] = useState(songs);
    const [currentTrack, setCurrentTrack] = useState(null);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

    const handlePlaySong =(song, index) => {
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
    }

    return { allSongs, handlePlaySong, currentTrack, currentTrackIndex };
}