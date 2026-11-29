'use client';
import { useState } from 'react';
import { Video, Trash2, ArrowLeft, Play, ExternalLink, X, Edit2 } from 'lucide-react';
import { getCampusLabel } from '@/lib/gallery';

interface Props {
  activeAlbum: string;
  activeCategory: string;
  items: any[];
  onBack: () => void;
  onDelete: (id: string) => void;
  onEdit: (item: any) => void; // <-- Added the missing prop type
}

const formatUrl = (url: string) => url ? url.replace(/\.(heic|heif)$/i, '.jpg') : '';

// Helper to extract the core YouTube ID from any YouTube link format
const getYouTubeId = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

// Generates the thumbnail URL using the extracted ID
const getYouTubeThumbnail = (url: string) => {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
};

export default function MediaGrid({ activeAlbum, activeCategory, items, onBack, onDelete, onEdit }: Props) {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  return (
    <>
      <div className="animate-in slide-in-from-right-4 duration-300">
        <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200">
          <button onClick={onBack} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors" title="Back to Albums">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{activeAlbum}</h3>
            <p className="text-sm text-gray-500 font-medium">{items?.length || 0} Items in {activeCategory === 'All' ? items?.[0]?.category || 'Album' : activeCategory}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items?.map((item) => {
            const isVideo = item.media_type === 'video';
            const ytId = isVideo ? getYouTubeId(item.url) : null;
            const itemImgUrl = isVideo ? getYouTubeThumbnail(item.url) : formatUrl(item.url);

            return (
              <div key={item.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group relative transition-transform hover:-translate-y-1 hover:shadow-md">
                
                {/* Image/Video Container - Now clickable for BOTH media types */}
                <div 
                  className="relative aspect-video bg-gray-100 flex items-center justify-center overflow-hidden group/media cursor-pointer"
                  onClick={() => {
                    if (isVideo) {
                      if (ytId) setPlayingVideoId(ytId);
                      else window.open(item.url, '_blank'); 
                    } else {
                      // It's an image, open the image lightbox!
                      if (itemImgUrl) setViewingImage(itemImgUrl);
                    }
                  }}
                  title={isVideo ? "Click to play video" : "Click to view image"}
                >
                  {itemImgUrl ? (
                    <>
                      <img 
                        src={itemImgUrl} 
                        alt={item.alt_text || 'Gallery Media'} 
                        className="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-500" 
                        loading="lazy" 
                        onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/f8fafc/94a3b8?text=Image+Unavailable'; }}
                      />
                      {isVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/media:bg-black/40 transition-colors">
                          <div className="bg-admin-primary/90 rounded-full p-2.5 backdrop-blur-sm shadow-lg transform group-hover/media:scale-110 transition-transform">
                            <Play size={20} className="text-white fill-white" />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-admin-primary opacity-60 group-hover/media:opacity-100 transition-opacity">
                      <Video size={40} className="mb-2" />
                      {isVideo && <span className="text-xs font-bold flex items-center gap-1">Play Video</span>}
                    </div>
                  )}
                  
                  {/* Action Buttons (Edit & Delete) */}
                  {/* Action Buttons (Edit & Delete) */}
<div className="absolute top-2 right-2 flex gap-2 z-20">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onEdit(item); }}
                      className="p-2 bg-white/95 text-gray-700 rounded-full hover:text-admin-primary hover:scale-110 shadow-sm transition-all"
                      title="Edit Labels"
                    >
                      <Edit2 size={16} />
                    </button>
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
                      className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 hover:scale-110 shadow-sm transition-all"
                      title="Delete Asset"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>

                <div className="p-4">
                  <p className="font-bold text-sm text-gray-800 truncate">{item.album}</p>
                  <p className="text-xs text-gray-500 font-medium mt-0.5 truncate">
                    {item.category} &middot; {getCampusLabel(item.campus)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Embedded Video Modal */}
      {playingVideoId && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6 transition-all animate-in fade-in duration-200"
          onClick={() => setPlayingVideoId(null)} // Click background to close
        >
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/10 animate-in zoom-in-95 duration-300">
            <button
              onClick={() => setPlayingVideoId(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-red-600 text-white rounded-full backdrop-blur-md transition-colors"
              title="Close Video"
            >
              <X size={24} />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${playingVideoId}?autoplay=1&rel=0`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            ></iframe>
          </div>
        </div>
      )}

      {/* High-Resolution Image Modal */}
      {viewingImage && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6 transition-all animate-in fade-in duration-200"
          onClick={() => setViewingImage(null)} // Click background to close
        >
          <button
            onClick={() => setViewingImage(null)}
            className="absolute top-6 right-6 z-10 p-2 bg-black/50 hover:bg-red-600 text-white rounded-full backdrop-blur-md transition-colors shadow-lg"
            title="Close Image"
          >
            <X size={24} />
          </button>
          
          <div 
            className="relative w-full max-w-6xl max-h-[90vh] flex items-center justify-center animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()} // Prevent clicking the image from closing the modal
          >
            <img
              src={viewingImage}
              alt="Expanded view"
              className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl ring-1 ring-white/10"
            />
          </div>
        </div>
      )}
    </>
  );
}