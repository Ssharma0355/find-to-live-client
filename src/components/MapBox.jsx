import React, { useEffect, useRef } from 'react'
import { MapboxSearchBox } from '@mapbox/search-js-web'

function MapBox() {
    const containerRef = useRef(null);
    useEffect(()=>{
        const searchBox = new MapboxSearchBox();
       searchBox.accessToken = process.env.REACT_APP_MAPBOX_KEY;
       console.log(process.env.REACT_APP_MAPBOX_KEY);
       searchBox.placeholder = "Search your area here";
      searchBox.addEventListener("retrieve", (event) => {
       console.log("Selected Place:", event.detail.features[0]);
    });

    containerRef.current.appendChild(searchBox);

    return () => {
      searchBox.remove();
    };
   

    },[])
    return <div ref={containerRef} />;
}

export default MapBox
