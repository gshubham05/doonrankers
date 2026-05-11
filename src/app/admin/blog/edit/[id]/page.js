'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import PostEditor from '@/components/admin/PostEditor';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default function EditPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      const res = await fetch('/api/admin/posts/' + id);
      if (res.ok) {
        const data = await res.json();
        setPost(data.post);
      } else {
        setError('Post not found');
      }
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div style={{ display:'flex', minHeight:'100vh', background:'#F1F5F9' }}>
        <AdminSidebar />
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:12 }}>
          <div style={{ fontSize:36 }}>⏳</div>
          <div style={{ fontFamily:'Sora,sans-serif', fontSize:15, color:'#64748B' }}>Loading post…</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display:'flex', minHeight:'100vh', background:'#F1F5F9' }}>
        <AdminSidebar />
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:12 }}>
          <div style={{ fontSize:44 }}>❌</div>
          <div style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:18, color:'#0A1628' }}>Post Not Found</div>
          <a href="/admin/dashboard" style={{ color:'#1E6BFF', fontSize:14 }}>← Back to Dashboard</a>
        </div>
      </div>
    );
  }

  return <PostEditor mode="edit" postId={id} initialPost={post} />;
}
