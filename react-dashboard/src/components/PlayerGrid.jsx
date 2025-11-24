import React, { useEffect, useRef, useState } from 'react';
import HlsPlayer from './HlsPlayer';
import useSync from '../hooks/useSync';

export default function PlayerGrid({ streams }){
  const [videoEls, setVideoEls] = useState([]); // store actual HTMLVideoElement
  const readyVideos = useRef([]);
  const [playing, setPlaying] = useState(false);

  // sync hook uses actual video elements array
  const { isSyncing } = useSync(videoEls, true);

  const onPlayerReady = (video)=>{
    // ensure it's included
    if(!readyVideos.current.includes(video)) readyVideos.current.push(video);
    setVideoEls(Array.from(readyVideos.current));
  };

  useEffect(()=>{
    // When all players are ready, optionally auto-start
    // We'll leave control to user
  }, [videoEls.length]);

  const togglePlay = ()=>{
    setPlaying(p=>!p);
  };

  // simple responsive columns
  const cols = streams.length <=2 ? 2 : 3;

  return (
    <div>
      <div className="header">
        <div className="title">Multi HLS Dashboard — Mock Streams</div>
        <div>
          <button className="button" onClick={togglePlay}>{playing ? 'Pause' : 'Play'}</button>
          <span className="small" style={{marginLeft:12}}>Sync: {isSyncing ? 'ON' : 'OFF'}</span>
        </div>
      </div>
      <div className={`grid columns-${cols}`}>
        {streams.map((s,idx)=> (
          <div key={s} className="card">
            <HlsPlayer src={s} onReady={onPlayerReady} playing={playing} muted={true} />
            <div className="small" style={{marginTop:8}}>Camera {idx+1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
