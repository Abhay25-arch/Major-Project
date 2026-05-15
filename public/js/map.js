
  let mapToken=mapToken;
  console.log(mapToken);
  mapboxgl.accessToken=mapToken;
    mapboxgl.accessToken =
      'pk.eyJ1IjoizGVsdGEtc3R1ZHVlbnQiLCJhIjoiY2xvMDk0MTVhMTJ3ZDJrcGR5ZDFkaH4ciJ9.Gj2VU1wvxc7rFVt5E4KLOQ';

    const map = new mapboxgl.Map({
      container: 'map', // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: listing.geometry.coordinates, // starting position [lng, lat]
      zoom: 9 // starting zoom
    });
    console.log(cordinates);

const marker=new mapboxgl.Marker({color:"red"})
.setLngLat(listing.geometry.coordinates)
.setPopup(new mapboxgl.Popup({offset:25}))
.setHTML(`<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`)
.addTo(map);