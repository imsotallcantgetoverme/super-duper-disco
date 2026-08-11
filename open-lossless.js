const MODULE = {
  id: "open-lossless",
  name: "OpenLossless",
  version: "1.0.0",
  author: "jack",
  labels: ["LOSSLESS", "FREE"],

  searchTracks: async function(query, limit) {
    var url = "https://tidal.squid.wtf/search/?s=" + encodeURIComponent(query) + "&limit=" + (limit || 25);
    var res = await fetch(url);
    var data = await res.json();

    var items = [];
    if (data.data && data.data.items) {
      items = data.data.items;
    } else if (data.items) {
      items = data.items;
    } else if (data.tracks) {
      items = data.tracks;
    }

    var tracks = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      tracks.push({
        id: String(item.id),
        title: item.title || "Unknown",
        artist: (item.artist && item.artist.name) || item.artist || "Unknown",
        album: (item.album && item.album.title) || item.album || "Unknown",
        duration: item.duration || 0,
        albumCover: (item.album && item.album.cover) || item.cover || null
      });
    }

    return { tracks: tracks, total: tracks.length };
  },

  getTrackStreamUrl: async function(trackId, quality) {
    var url = "https://tidal.squid.wtf/track/?id=" + trackId + "&quality=LOSSLESS";
    var res = await fetch(url);
    var json = await res.json();

    var streamUrl = null;
    if (json.streamUrl) streamUrl = json.streamUrl;
    else if (json.url) streamUrl = json.url;
    else if (json.data && json.data.url) streamUrl = json.data.url;

    return {
      streamUrl: streamUrl,
      track: {
        id: String(trackId),
        audioQuality: "LOSSLESS"
      }
    };
  }
};

return MODULE;
