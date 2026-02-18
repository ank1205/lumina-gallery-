
import { supabase } from './supabase';
import { Photo, Album, Category } from '../types';

const BACKEND_URL = 'http://localhost:3000/api';

export const api = {
    // Photos
    async getPhotos(): Promise<Photo[]> {
        const { data, error } = await supabase
            .from('photos')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        // Transform snake_case to camelCase matches existing types
        return data.map((p: any) => ({
            id: p.id,
            url: p.url,
            title: p.title,
            description: p.description,
            date: p.date,
            location: p.location,
            category: p.category_id,
            isFavorite: p.is_favorite
        }));
    },

    async getPhoto(id: string): Promise<Photo | null> {
        const { data, error } = await supabase
            .from('photos')
            .select('*')
            .eq('id', id)
            .single();

        if (error) return null;

        const p = data;
        return {
            id: p.id,
            url: p.url,
            title: p.title,
            description: p.description,
            date: p.date,
            location: p.location,
            category: p.category_id,
            isFavorite: p.is_favorite
        };
    },

    // Albums
    async getAlbums(): Promise<Album[]> {
        const { data, error } = await supabase
            .from('albums')
            .select('*');

        if (error) throw error;

        return data.map((a: any) => ({
            id: a.id,
            name: a.name,
            count: a.count,
            imageUrl: a.image_url,
            isFavorite: a.is_favorite,
            isHidden: a.is_hidden
        }));
    },

    // Categories
    async getCategories(): Promise<Category[]> {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('count', { ascending: false });

        if (error) throw error;

        return data.map((c: any) => ({
            id: c.id,
            name: c.name,
            icon: c.icon,
            count: c.count,
            imageUrl: c.image_url
        }));
    },

    // AI Service
    async generateCaption(imageUrl: string): Promise<string> {
        try {
            // Fetch image and convert to base64
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const base64Data = await new Promise<string>((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const result = reader.result as string;
                    resolve(result.split(',')[1]);
                };
                reader.readAsDataURL(blob);
            });

            const res = await fetch(`${BACKEND_URL}/generate-caption`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ imageBase64: base64Data, mimeType: blob.type }),
            });

            if (!res.ok) throw new Error('Backend failed to generate caption');

            const data = await res.json();
            return data.caption;
        } catch (error) {
            console.error('API Caption Error:', error);
            return "Unable to generate caption.";
        }
    }
};
