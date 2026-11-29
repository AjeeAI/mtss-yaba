'use client';
import { FolderOpen, Video, ArrowLeft, Play } from 'lucide-react';
import { getCampusLabel } from '@/lib/gallery';

interface Props {
  albums: Record<string, any[]>;
  onSelectAlbum: (albumName: string) => void;
}

// Format HEIC image URLs
const formatUrl = (url: string) => url ? url.replace(/\.(heic|heif)$/i, '.jpg') : '';

// Helper to extract YouTube ID and generate the official thumbnail URL
const getYouTubeThumbnail = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://img.youtube.com/vi/${match[2]}/hqdefault.jpg`;
  }
  return null;
};

export default function AlbumGrid({ albums, onSelectAlbum }: Props) {
  if (Object.keys(albums).length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
        <FolderOpen size={48} className="mx-auto text-gray-300 mb-3" />
        <p className="text-gray-500 font-medium">No albums found for this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Object.entries(albums).map(([albumName, items]) => {
        const coverItem = items[0];
        const isVideo = coverItem.media_type === 'video';
        
        // Attempt to get a YouTube thumbnail if it's a video, otherwise use the image URL
        const coverImgUrl = isVideo ? getYouTubeThumbnail(coverItem.url) : formatUrl(coverItem.url);
        
        return (
          <div 
            key={albumName} 
            onClick={() => onSelectAlbum(albumName)}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group relative transition-transform hover:-translate-y-1 hover:shadow-md cursor-pointer flex flex-col"
          >
            <div className="relative aspect-video bg-gray-100 overflow-hidden">
              
              {coverImgUrl ? (
                <>
                  <img 
                    src={coverImgUrl} 
                    alt={albumName} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    loading="lazy" 
                  />
                  {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                      <div className="bg-admin-primary/90 rounded-full p-2.5 backdrop-blur-sm shadow-lg">
                        <Play size={20} className="text-white fill-white" />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Video size={48} className="text-admin-primary opacity-60" />
                </div>
              )}

              {/* Campus & Item Count Badges */}
              <div className="absolute top-2 left-2 bg-admin-primary/85 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full z-10 max-w-[60%] truncate">
                {getCampusLabel(coverItem.campus)}
              </div>
              <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full z-10">
                {items.length} {items.length === 1 ? 'Item' : 'Items'}
              </div>
              <div className="absolute inset-0 bg-admin-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-0 pointer-events-none" />
            </div>
            
            <div className="p-4 bg-white z-10">
              <h3 className="font-bold text-gray-800 text-lg truncate">{albumName}</h3>
              <p className="text-sm text-admin-primary font-medium mt-1 flex items-center gap-1">
                Explore Album <ArrowLeft size={14} className="rotate-180" />
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}