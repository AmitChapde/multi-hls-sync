import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

export default function HlsPlayer({ src, onReady, playing, muted=false }){
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(()=>{
    const video = videoRef.current;
    if(!video) return;

    // If native HLS support (Safari), attach src directly
    if (video.canPlayType('application/vnd.apple.mpegurl')){
      video.src = src;
      video.addEventListener('loadedmetadata', ()=>{
        setReady(true);
        onReady && onReady(video);
      });
    } else if (Hls.isSupported()){
      const hls = new Hls({enableWorker:true});
      hls.loadSource(src);
      hls.attachMedia(video);
      const onManifest = ()=>{
        setReady(true);
        onReady && onReady(video);
      };
      hls.on(Hls.Events.MANIFEST_PARSED, onManifest);
      return ()=>{
        hls.destroy();
      }
    }
  }, [src]);

  useEffect(()=>{
    const v = videoRef.current; if(!v) return;
    if(playing){
      v.play().catch(()=>{/* autoplay blocked */});
    } else {
      v.pause();
    }
  }, [playing]);

  return (
    <div className="video-wrap card">
      <video ref={videoRef} muted={muted} playsInline controls={false} />
    </div>
  );
}
