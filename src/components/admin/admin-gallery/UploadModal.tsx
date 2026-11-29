'use client';

import { useState, useRef, useMemo } from 'react';
import { X, Loader2, ImagePlus, Image as ImageIcon, Trash2, Upload, Link as LinkIcon, Film, Info } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { isValidHttpUrl } from '@/lib/security';
import { DEFAULT_CAMPUS, GALLERY_CAMPUSES } from '@/lib/gallery';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  media: any[];
  defaultCampus?: string;
}

export default function UploadModal({ isOpen, onClose, onSuccess, media, defaultCampus = DEFAULT_CAMPUS }: Props) {
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [uploadMethod, setUploadMethod] = useState<'file' | 'link'>('file');
  const [linkUrl, setLinkUrl] = useState('');

  const [file, setFile] = useState<File | null>(null);
  const [selectedCampus, setSelectedCampus] = useState<string | null>(null);
  const [category, setCategory] = useState('');
  const [album, setAlbum] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const campus = selectedCampus ?? (defaultCampus || DEFAULT_CAMPUS);

  const campusMedia = useMemo(
    () => media.filter((item) => (item.campus || DEFAULT_CAMPUS) === campus),
    [media, campus]
  );

  const allUniqueCategories = useMemo(
    () => Array.from(new Set(campusMedia.map((item) => item.category).filter(Boolean))),
    [campusMedia]
  );
  const contextualAlbums = useMemo(() => {
    if (!category.trim()) return Array.from(new Set(campusMedia.map((item) => item.album).filter(Boolean)));
    const relevantMedia = campusMedia.filter((item) => item.category?.toLowerCase() === category.trim().toLowerCase());
    return Array.from(new Set(relevantMedia.map((item) => item.album).filter(Boolean)));
  }, [campusMedia, category]);

  if (!isOpen) return null;

  const handleFileSelect = async (selectedFile: File | null) => {
    if (!selectedFile || mediaType === 'video') {
      clearFileState();
      return;
    }

    setIsConverting(true);
    setImageError(false);

    try {
      const headerBuffer = await selectedFile.slice(0, 16).arrayBuffer();
      const headerString = Array.from(new Uint8Array(headerBuffer)).map(b => String.fromCharCode(b)).join('');
      
      const isHeic = selectedFile.type === 'image/heic' || selectedFile.type === 'image/heif' ||
        selectedFile.name.toLowerCase().match(/\.(heic|heif)$/) ||
        (headerString.includes('ftyp') && (headerString.includes('heic') || headerString.includes('mif1') || headerString.includes('hevc')));

      if (isHeic) {
        const buffer = await selectedFile.arrayBuffer();
        const blobData = new Blob([buffer], { type: 'image/heic' });
        const heic2any = (await import('heic2any')).default;
        const convertedBlob = await heic2any({ blob: blobData, toType: 'image/jpeg', quality: 0.8 });
        const finalBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
        const newFileName = selectedFile.name.replace(/\.(heic|heif|jpeg|jpg)$/i, '.jpg');
        const convertedFile = new File([finalBlob], newFileName, { type: 'image/jpeg' });
        
        setFile(convertedFile);
        setPreviewUrl(URL.createObjectURL(convertedFile));
      } else {
        setFile(selectedFile);
        setPreviewUrl(URL.createObjectURL(selectedFile));
      }
    } catch (error) {
      console.error("File processing failed:", error);
      setFile(selectedFile);
      setPreviewUrl('fallback'); 
    } finally {
      setIsConverting(false);
    }
  };

  const clearFileState = () => {
    setFile(null);
    if (previewUrl && previewUrl !== 'fallback') URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setImageError(false);
    setLinkUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrag = (e: React.DragEvent, isEntering: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isConverting && uploadMethod === 'file') setIsDragging(isEntering);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (!isConverting && uploadMethod === 'file' && e.dataTransfer.files?.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (uploadMethod === 'file' && !file) return alert("Please select a file.");
    if (uploadMethod === 'link') {
      if (!linkUrl.trim()) return alert("Please enter a valid link.");
      if (!isValidHttpUrl(linkUrl.trim())) return alert("Please enter a valid HTTP or HTTPS link.");
    }
    if (!category.trim() || !album.trim()) return alert("Please provide a category and album.");
    
    setIsUploading(true);
    try {
      let finalUrl = linkUrl.trim();

      if (uploadMethod === 'file' && file) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'mtss_website_preset'); 

        // Strictly limited to /image/upload to act as a hard guardrail against heavy video files
        const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, { 
          method: 'POST', 
          body: formData 
        });
        
        const cloudinaryData = await res.json();
        if (!res.ok) throw new Error(cloudinaryData.error?.message || 'Cloudinary upload failed');
        
        finalUrl = cloudinaryData.secure_url;
        if (finalUrl.toLowerCase().endsWith('.heic')) {
          finalUrl = finalUrl.replace(/\.heic$/i, '.jpg');
        }
      }

      const { error } = await supabase.from('gallery_media').insert([{
        media_type: mediaType, 
        url: finalUrl, 
        campus: campus || DEFAULT_CAMPUS,
        category: category.trim(), 
        album: album.trim(), 
        alt_text: uploadMethod === 'file' ? file?.name : `${mediaType} from link`
      }]);

      if (error) throw error;
      
      clearFileState();
      setSelectedCampus(null);
      setCategory('');
      setAlbum('');
      setMediaType('image');
      setUploadMethod('file');
      
      onSuccess();
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred during upload. Check console.");
    } finally {
      setIsUploading(false);
    }
  };

  const isSubmitDisabled = isUploading || isConverting || 
    (uploadMethod === 'file' && !file) || 
    (uploadMethod === 'link' && !linkUrl.trim());

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-all">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ImagePlus size={20} className="text-admin-primary" /> Upload Asset
          </h3>
          <button onClick={() => { clearFileState(); setSelectedCampus(null); onClose(); }} className="text-gray-400 hover:text-gray-700 hover:rotate-90 transition-all rounded-full p-1">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleUpload} className="p-6 flex flex-col gap-5">
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-100 p-1 rounded-lg flex shadow-inner">
              <button 
                type="button" 
                onClick={() => setMediaType('image')} 
                className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all ${mediaType === 'image' ? 'bg-white shadow text-admin-primary' : 'text-gray-500 hover:text-gray-700'}`}
              > 
                <ImageIcon size={16}/> Image 
              </button>
              <button 
                type="button" 
                onClick={() => { 
                  setMediaType('video'); 
                  setUploadMethod('link'); // Force link method when video is selected
                  clearFileState(); 
                }} 
                className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all ${mediaType === 'video' ? 'bg-white shadow text-admin-primary' : 'text-gray-500 hover:text-gray-700'}`}
              > 
                <Film size={16}/> Video 
              </button>
            </div>
            
            <div className="bg-gray-100 p-1 rounded-lg flex shadow-inner">
              <button 
                type="button" 
                onClick={() => setUploadMethod('file')} 
                disabled={mediaType === 'video'} // Lock the file button if video is selected
                className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all ${
                  uploadMethod === 'file' ? 'bg-white shadow text-admin-primary' : 'text-gray-500 hover:text-gray-700'
                } ${mediaType === 'video' ? 'opacity-40 cursor-not-allowed bg-transparent shadow-none' : ''}`}
                title={mediaType === 'video' ? "Video file uploads are disabled to save bandwidth." : ""}
              > 
                <Upload size={16}/> File 
              </button>
              <button 
                type="button" 
                onClick={() => setUploadMethod('link')} 
                className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all ${uploadMethod === 'link' ? 'bg-white shadow text-admin-primary' : 'text-gray-500 hover:text-gray-700'}`}
              > 
                <LinkIcon size={16}/> Link 
              </button>
            </div>
          </div>

          {/* Helper Message for Video */}
          {mediaType === 'video' && (
            <div className="bg-blue-50 text-blue-800 text-xs px-3 py-2 rounded flex items-center gap-2 border border-blue-100">
              <Info size={14} className="shrink-0" />
              <span>To ensure fast loading times and save bandwidth, videos must be hosted on platforms like YouTube or Vimeo. Please paste the video link below.</span>
            </div>
          )}

          {/* Conditional Input Area */}
          {uploadMethod === 'file' ? (
            <div 
              onClick={() => !previewUrl && !isConverting && fileInputRef.current?.click()}
              onDragOver={(e) => handleDrag(e, true)}
              onDragLeave={(e) => handleDrag(e, false)}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl transition-all overflow-hidden cursor-pointer ${isDragging ? 'border-admin-primary bg-admin-primary/5 scale-[1.02]' : 'border-gray-300 bg-gray-50 hover:bg-gray-100/50'}`}
            >
              {isConverting && (
                <div className="absolute inset-0 bg-white/90 z-10 flex flex-col items-center justify-center backdrop-blur-sm">
                  <Loader2 size={32} className="animate-spin text-admin-primary mb-2" />
                  <span className="text-sm font-bold text-gray-800">Reading Image...</span>
                </div>
              )}

              {previewUrl ? (
                <div className="relative w-full h-full group">
                  {previewUrl === 'fallback' || imageError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-500">
                      <ImageIcon size={48} className="mb-2 opacity-40" />
                      <p className="text-sm font-medium">Ready to upload</p>
                    </div>
                  ) : (
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-contain bg-black/5" onError={() => setImageError(true)} />
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <button type="button" onClick={(e) => { e.stopPropagation(); clearFileState(); }} className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-red-50 hover:text-red-600 transition-colors">
                      <Trash2 size={16} /> Remove File
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 flex flex-col items-center pointer-events-none">
                  <div className="p-4 bg-white rounded-full shadow-sm mb-3">
                    <Upload className="h-8 w-8 text-admin-primary" />
                  </div>
                  <p className="text-sm text-gray-700 font-medium"><span className="text-admin-primary font-bold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">SVG, PNG, JPG, GIF, or HEIC (max. 10MB)</p>
                </div>
              )}
              
              <input 
                type="file" 
                ref={fileInputRef} 
                accept="image/*,.heic,.heif" 
                onChange={(e) => handleFileSelect(e.target.files?.[0] || null)} 
                className="hidden" 
              />
            </div>
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-inner">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {mediaType === 'image' ? "Image Source URL" : "YouTube or Video URL"}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LinkIcon className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="url"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder={mediaType === 'image' ? "https://example.com/image.jpg" : "https://youtube.com/watch?v=..."}
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary outline-none transition-all text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Campus</label>
            <select
              value={campus}
              onChange={(e) => setSelectedCampus(e.target.value)}
              className="w-full border border-gray-200 rounded-lg p-2.5 text-sm bg-white outline-none shadow-sm focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all"
              required
            >
              {GALLERY_CAMPUSES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
              <input type="text" list="cat-suggestions" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none shadow-sm focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all" required />
              <datalist id="cat-suggestions">{allUniqueCategories.map((cat, idx) => <option key={idx} value={cat as string} />)}</datalist>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Album</label>
              <input type="text" list="alb-suggestions" value={album} onChange={(e) => setAlbum(e.target.value)} disabled={!category.trim()} className="w-full border border-gray-200 rounded-lg p-2.5 text-sm disabled:opacity-60 disabled:bg-gray-100 shadow-sm focus:ring-2 focus:ring-admin-primary/20 focus:border-admin-primary transition-all" required />
              <datalist id="alb-suggestions">{contextualAlbums.map((alb, idx) => <option key={idx} value={alb as string} />)}</datalist>
            </div>
          </div>

          <div className="mt-2 pt-4 border-t border-gray-100 flex justify-end gap-3">
            <button type="button" onClick={() => { clearFileState(); setSelectedCampus(null); onClose(); }} className="px-5 py-2.5 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
            <button type="submit" disabled={isSubmitDisabled} className="px-6 py-2.5 bg-admin-primary text-white font-bold rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm transition-all">
              {isUploading ? <><Loader2 size={18} className="animate-spin" /> Processing...</> : "Upload & Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
