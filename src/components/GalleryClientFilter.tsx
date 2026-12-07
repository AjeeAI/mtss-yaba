'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { Play, X, Video, MapPin, ChevronDown } from 'lucide-react';
import { GALLERY_CAMPUSES, getCampusLabel } from '@/lib/gallery';

// Format HEIC image URLs
const formatUrl = (url: string) => url ? url.replace(/\.(heic|heif)$/i, '.jpg') : '';

// Helper to extract the core YouTube ID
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

export default function GalleryClientFilter() {
  const [activeCampus, setActiveCampus] = useState<string>("All");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeAlbum, setActiveAlbum] = useState<string | null>(null);
  
  // Modal States
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  // 1. Fetch Categories (scoped by selected campus)
  const { data: dynamicCategories = [] } = useQuery({
    queryKey: ['gallery-categories', activeCampus],
    queryFn: async () => {
      const params = activeCampus !== 'All' ? `?campus=${encodeURIComponent(activeCampus)}` : '';
      const res = await fetch(`/api/categories${params}`);
      if (!res.ok) return ["All"];
      const data = await res.json();
      
      // Filter out 'All' if it exists in the DB, then forcefully add it to the very front!
      const fetchedCats = data.categories.filter((cat: string) => cat !== "All");
      return ["All", ...fetchedCats];
    }
  });

  // Auto-select first category
  useEffect(() => {
    if (dynamicCategories.length > 0 && !activeCategory) {
      setActiveCategory(dynamicCategories[0]);
    }
  }, [dynamicCategories, activeCategory]);

  // 2. Fetch Images for the Campus & Category
  const fetchImages = async ({ pageParam = 0 }) => {
    const params = new URLSearchParams({
      campus: activeCampus,
      category: activeCategory,
      cursor: String(pageParam),
    });
    const res = await fetch(`/api/gallery?${params.toString()}`);
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  };

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } = useInfiniteQuery({
    queryKey: ['gallery', activeCampus, activeCategory],
    queryFn: fetchImages,
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled: !!activeCategory,
  });
  
  const allImages = data ? data.pages.flatMap(page => page.images) : [];

  const groupedAlbums = useMemo(() => {
    const groups: Record<string, any[]> = {};
    allImages.forEach(img => {
      const albumName = img.album || "Miscellaneous";
      if (!groups[albumName]) groups[albumName] = [];
      groups[albumName].push(img);
    });
    return groups;
  }, [allImages]);

  const handleCampusChange = (campusSlug: string) => {
    setActiveCampus(campusSlug);
    setActiveCategory("All");
    setActiveAlbum(null);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveAlbum(null); 
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      
      {/* --- CAMPUS FILTER TABS --- */}
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-6">
        <button
          onClick={() => handleCampusChange("All")}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeCampus === "All"
              ? "bg-[#3B2353] text-white shadow-md"
              : "bg-white/80 text-[#3B2353] border border-[#3B2353]/15 hover:border-[#3B2353]/40"
          }`}
        >
          <MapPin size={13} />
          All Campuses
        </button>
        {GALLERY_CAMPUSES.map((campus) => {
          const isActive = activeCampus === campus.slug;
          return (
            <button
              key={campus.slug}
              onClick={() => handleCampusChange(campus.slug)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                isActive
                  ? "bg-[#3B2353] text-white shadow-md"
                  : "bg-white/80 text-[#3B2353] border border-[#3B2353]/15 hover:border-[#3B2353]/40"
              }`}
            >
              <MapPin size={13} />
              {campus.label}
            </button>
          );
        })}
      </div>

      {/* --- CATEGORY DROPDOWN --- */}
      <div className="flex justify-center mb-16">
        <label className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#3B2353]">
            Category
          </span>
          <div className="relative">
            <select
              value={activeCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="appearance-none w-60 sm:w-72 pl-4 pr-10 py-2.5 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-[#3B2353] shadow-sm cursor-pointer transition-colors hover:border-[#A93226]/50 focus:outline-none focus:border-[#A93226] focus:ring-2 focus:ring-[#A93226]/20"
            >
              {dynamicCategories.map((category: string) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Categories' : category.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A93226] pointer-events-none"
            />
          </div>
        </label>
      </div>

      {/* --- LOADING & ERROR STATES --- */}
      {status === 'pending' && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-10 h-10 border-4 border-[#A93226]/20 border-t-[#A93226] rounded-full animate-spin"></div>
          <p className="text-[#3B2353] font-medium animate-pulse">Loading breathtaking moments...</p>
        </div>
      )}
      {status === 'error' && (
        <div className="text-center py-20 bg-red-50 rounded-2xl border border-red-100">
          <p className="text-red-600 font-medium">We couldn't load the gallery right now.</p>
        </div>
      )}

      {/* --- VIEW 1: ALBUM GRID (Sleek Cards) --- */}
      {status === 'success' && !activeAlbum && (
        <div className="flex flex-wrap justify-center gap-8 xl:gap-10">
          {Object.keys(groupedAlbums).length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-32 text-gray-400 bg-gray-50/50 rounded-3xl border border-dashed border-gray-200">
              <Video className="w-16 h-16 mb-4 text-gray-300" />
              <p className="text-lg font-medium text-gray-500">No albums in this category yet</p>
            </div>
          ) : (
            Object.keys(groupedAlbums).map((albumName) => {
              const albumImages = groupedAlbums[albumName];
              const coverImage = albumImages[0]; 
              const isVideo = coverImage?.media_type === 'video';
              const coverImgUrl = isVideo ? getYouTubeThumbnail(coverImage.src) : formatUrl(coverImage?.src);

              return (
                <div 
                  key={albumName} 
                  onClick={() => setActiveAlbum(albumName)}
                  className="group flex-none w-[320px] sm:w-[350px] cursor-pointer rounded-3xl overflow-hidden bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 border border-gray-50 flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#3B2353]/5 to-[#A93226]/5">
                    {coverImgUrl ? (
                      <>
                        <img
                          src={coverImgUrl}
                          alt={albumName}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                          onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/f8fafc/94a3b8?text=Image+Unavailable'; }}
                        />
                        {isVideo && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                            <div className="bg-[#A93226]/90 rounded-full p-3 backdrop-blur-sm shadow-lg">
                              <Play size={24} className="text-white fill-white" />
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-50">
                        <Video className="w-12 h-12 text-gray-300" />
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="absolute top-4 left-4 bg-[#3B2353]/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold tracking-wide px-3 py-1 rounded-full shadow-lg pointer-events-none max-w-[55%] truncate">
                      {getCampusLabel(coverImage?.campus)}
                    </div>
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold tracking-wide px-4 py-1.5 rounded-full shadow-lg pointer-events-none">
                      {albumImages.length} {albumImages.length === 1 ? 'Item' : 'Items'}
                    </div>
                  </div>

                  <div className="p-8 flex-grow flex flex-col justify-between bg-white relative">
                    <h3 className="text-xl font-bold text-[#3B2353] group-hover:text-[#A93226] transition-colors line-clamp-2">
                      {albumName.replace(/_/g, ' ')}
                    </h3>
                    <div className="flex items-center mt-4 text-sm font-semibold text-gray-400 group-hover:text-[#A93226] transition-colors">
                      Explore Album 
                      <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
      
      {/* --- VIEW 2: SINGLE ALBUM DETAIL --- */}
      {status === 'success' && activeAlbum && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b border-gray-100 gap-4">
            <div>
              <button 
                onClick={() => setActiveAlbum(null)}
                className="group flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#A93226] transition-colors mb-4"
              >
                <div className="p-1.5 rounded-full bg-gray-50 group-hover:bg-[#A93226]/10 transition-colors">
                  <svg className="w-4 h-4 transform group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </div>
                Back to Albums
              </button>
              <h2 className="text-4xl font-serif font-bold text-[#3B2353] capitalize tracking-tight">
                {activeAlbum.replace(/_/g, ' ')}
              </h2>
            </div>
            
            <div className="flex items-center gap-2 text-sm font-bold text-[#A93226] bg-[#A93226]/5 px-5 py-2.5 rounded-full border border-[#A93226]/10 w-fit">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {groupedAlbums[activeAlbum]?.length} Media Items
            </div>
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {groupedAlbums[activeAlbum].map((image: any, i: number) => {
              const isVideo = image.media_type === 'video';
              const ytId = isVideo ? getYouTubeId(image.src) : null;
              const itemImgUrl = isVideo ? getYouTubeThumbnail(image.src) : formatUrl(image.src);

              return (
                <div 
                  key={image.id} 
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
                  style={{ animationDelay: `${i * 50}ms` }}
                  onClick={() => {
                    if (isVideo) {
                      if (ytId) setPlayingVideoId(ytId);
                      else window.open(image.src, '_blank'); 
                    } else {
                      if (itemImgUrl) setViewingImage(itemImgUrl);
                    }
                  }}
                >
                  {itemImgUrl ? (
                    <>
                      <img
                        src={itemImgUrl}
                        alt={image.alt || 'Gallery Media'}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400/f8fafc/94a3b8?text=Image+Unavailable'; }}
                      />
                      {isVideo && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors duration-300">
                          <div className="bg-[#A93226]/90 rounded-full p-3 backdrop-blur-sm shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                            <Play size={24} className="text-white fill-white" />
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-[#3B2353] opacity-60">
                      <Video size={48} className="mb-2" />
                    </div>
                  )}
                  
                  {/* Subtle dark overlay on hover for images */}
                  {!isVideo && <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none"></div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* --- LOAD MORE BUTTON --- */}
      {hasNextPage && activeAlbum && (
        <div className="mt-20 flex justify-center pb-12">
          <button 
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className={`flex items-center gap-2 px-10 py-3.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 ${
              isFetchingNextPage 
                ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                : "bg-white text-[#3B2353] border border-gray-200 hover:border-[#3B2353] hover:shadow-xl hover:-translate-y-1"
            }`}
          >
            {isFetchingNextPage ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading...
              </>
            ) : (
              'Load More Discoveries'
            )}
          </button>
        </div>
      )}

      {/* --- LIGHTBOX MODALS --- */}
      
      {/* Embedded Video Modal */}
      {playingVideoId && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-6 transition-all animate-in fade-in duration-300"
          onClick={() => setPlayingVideoId(null)}
        >
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl shadow-2xl overflow-hidden ring-1 ring-white/10 animate-in zoom-in-95 duration-400">
            <button
              onClick={() => setPlayingVideoId(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-[#A93226] text-white rounded-full backdrop-blur-md transition-colors"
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6 transition-all animate-in fade-in duration-300"
          onClick={() => setViewingImage(null)} 
        >
          <button
            onClick={() => setViewingImage(null)}
            className="absolute top-6 right-6 z-10 p-2 bg-black/50 hover:bg-[#A93226] text-white rounded-full backdrop-blur-md transition-colors shadow-lg"
            title="Close Image"
          >
            <X size={24} />
          </button>
          
          <div 
            className="relative w-full max-w-6xl h-full max-h-[90vh] flex items-center justify-center animate-in zoom-in-95 duration-400"
            onClick={(e) => e.stopPropagation()} 
          >
            <img
              src={viewingImage}
              alt="Expanded view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl ring-1 ring-white/5"
            />
          </div>
        </div>
      )}

    </div>
  );
}