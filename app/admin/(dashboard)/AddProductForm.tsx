'use client';
import { useState, useEffect } from 'react';
import { addProduct, getCategories } from '@/app/actions';
import styles from '../admin.module.css';

export default function AddProductForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(files);
      
      const previews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(previews);
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    
    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      
      // Determine folder name based on selected category
      const categoryId = formData.get('categoryId');
      let folderName = 'general';
      if (categoryId) {
        const selectedCat = categories.find(c => String(c.id) === String(categoryId));
        if (selectedCat) {
          folderName = selectedCat.slug || selectedCat.name.toLowerCase().replace(/\s+/g, '-');
        }
      }
      
      let imageUrlsStr = '';
      
      if (selectedFiles.length > 0) {
        // Upload to Cloudinary API Route
        const uploadData = new FormData();
        selectedFiles.forEach(file => uploadData.append('file', file));
        uploadData.append('folder', folderName);
        
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: uploadData,
        });
        
        const uploadResult = await uploadRes.json();
        
        if (!uploadRes.ok) {
          throw new Error(uploadResult.error || 'Cloudinary upload failed. Please check your connection.');
        }
        
        if (!uploadResult.urls || uploadResult.urls.length === 0) {
          throw new Error('Image upload returned no URLs. Please try again.');
        }
        
        imageUrlsStr = uploadResult.urls.join(',');
      }
      
      // Append URLs to formData for addProduct action
      formData.set('images', imageUrlsStr);
      
      const res = await addProduct(formData);
      if (res?.error) {
        setStatus('error');
        setMessage(res.error);
      } else {
        setStatus('success');
        setMessage('✅ Product added! It is now live on the customer site.');
        form.reset();
        setSelectedFiles([]);
        setImagePreviews([]);
      }
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'An unexpected error occurred.');
    } finally {
      setTimeout(() => setStatus('idle'), 4000);
    }
  }

  return (
    <div className={styles.bentoCard}>
      <h3>Add New Product</h3>
      {status === 'success' && (
        <div style={{ background: 'rgba(92,139,110,0.1)', border: '1px solid rgba(92,139,110,0.3)', color: '#3D6B52', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem' }}>
          {message}
        </div>
      )}
      {status === 'error' && (
        <div style={{ background: 'rgba(224,96,96,0.1)', border: '1px solid rgba(224,96,96,0.3)', color: '#c05050', padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem' }}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div>
          <label>Product Name</label>
          <input name="name" type="text" placeholder="e.g. Velvet Sofa" required />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label>Category (Collection)</label>
            <select name="categoryId" required>
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Price (₹)</label>
            <input name="price" type="number" placeholder="e.g. 45000" required />
          </div>
        </div>

        <div>
          <label>Description</label>
          <textarea name="description" required rows={2} placeholder="Short product description..." />
        </div>

        <div>
          <label>Product Images</label>
          <input 
            type="file" 
            accept="image/*" 
            multiple 
            onChange={handleFileChange} 
            style={{ width: '100%', padding: '0.5rem', background: '#fcfaf7', borderRadius: '4px', border: '1px dashed #C8A97E', cursor: 'pointer' }}
          />
          {imagePreviews.length > 0 && (
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              {imagePreviews.map((src, i) => (
                <div key={i} style={{ width: '80px', height: '80px', position: 'relative' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`preview ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
                  {i === 0 && (
                    <span style={{ position: 'absolute', top: -5, right: -5, background: '#1C2B2D', color: '#C8A97E', fontSize: '0.6rem', padding: '2px 4px', borderRadius: '2px', fontWeight: 'bold' }}>Primary</span>
                  )}
                </div>
              ))}
            </div>
          )}
          <p style={{ fontSize: '0.7rem', color: '#666', marginTop: '0.5rem' }}>
            Select one or more images. The first image will be used as the primary thumbnail.
          </p>
        </div>

        <button type="submit" className={styles.primaryBtn} disabled={status === 'loading'}>
          {status === 'loading' ? '⏳ Saving...' : '+ Add to Catalog'}
        </button>
      </form>
    </div>
  );
}
