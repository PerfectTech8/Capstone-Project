const AlbumCard = ({ album, className }) => {
  return (
    <div className={`border rounded p-2 text-center ${className}`}>
      <img
        src={album.artworkUrl100}
        alt={album.collectionName}
        className="mx-auto mb-2"
      />
      <p className="font-semibold text-sm">{album.collectionName}</p>
      <p className="text-xs text-gray-600">{album.artistName}</p>
    </div>
  );
};

export default AlbumCard;