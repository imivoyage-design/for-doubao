import CampusArtwork from '@/components/CampusArtwork';
import { Link } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { logger } from '@lark-apaas/client-toolkit/logger';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Image } from '@client/src/components/ui/image';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@/components/ui/pagination';
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty';
import {
  Eye,
  Heart,
  MessageSquare,
  Bookmark,
  Search,
  Clock,
  TrendingUp,
  FileText,
  ChevronDown,
  ChevronUp,
  Hash,
  Sparkles,
  Coffee,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

import * as api from '@/api/posts';
import * as categoriesApi from '@/api/categories';
import CreatePostCard from './CreatePostCard';
import type { Category, Post } from '@shared/api.interface';

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const page = Number(searchParams.get('page')) || 1;
  const pageSize = 10;
  const categoryId = searchParams.get('categoryId') || '';
  const keyword = searchParams.get('keyword') || '';
  const sortBy = (searchParams.get('sortBy') as 'latest' | 'hot') || 'latest';

  const [searchInput, setSearchInput] = useState(keyword);
  const [categoryExpanded, setCategoryExpanded] = useState(false);

  const currentCategoryName = categoryId
    ? categories.find((c: Category) => c.id === categoryId)?.name || ''
    : '全部帖子';

  const fetchCategories = useCallback(async () => {
    try {
      const data = await categoriesApi.listCategories();
      setCategories(data);
    } catch (err: unknown) {
      logger.error('Failed to fetch categories', err);
    }
  }, []);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.listPosts({
        categoryId: categoryId || undefined,
        keyword: keyword || undefined,
        page,
        pageSize,
        sortBy,
      });
      setPosts(response.items);
      setTotal(response.total);
    } catch (err: unknown) {
      logger.error('Failed to fetch posts', err);
      setError('加载帖子失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  }, [categoryId, keyword, page, sortBy]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => { setSearchInput(keyword); }, [keyword]);

  const totalPages = Math.ceil(total / pageSize);

  const handleCategoryClick = (catId: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (catId) {
      newParams.set('categoryId', catId);
    } else {
      newParams.delete('categoryId');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
    setCategoryExpanded(false);
  };

  const handleSortChange = (sort: 'latest' | 'hot') => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('sortBy', sort);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      newParams.set('keyword', searchInput.trim());
    } else {
      newParams.delete('keyword');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', String(newPage));
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  const truncateContent = (content: string, maxLen: number) => {
    const plain = content.replace(/<[^>]*>/g, '').replace(/\n/g, ' ');
    return plain.length > maxLen ? plain.slice(0, maxLen) + '...' : plain;
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages: (number | 'ellipsis')[] = [];
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push('ellipsis');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push('ellipsis');
      pages.push(totalPages);
    }

    return (
      <Pagination className="mt-6">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => page > 1 && handlePageChange(page - 1)}
              className={page <= 1 ? 'pointer-events-none opacity-50 cursor-pointer' : 'cursor-pointer'}
            />
          </PaginationItem>
          {pages.map((p, idx) =>
            p === 'ellipsis' ? (
              <PaginationItem key={`ellipsis-${idx}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={p}>
                <PaginationLink
                  isActive={p === page}
                  onClick={() => handlePageChange(p)}
                  className="cursor-pointer"
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ),
          )}
          <PaginationItem>
            <PaginationNext
              onClick={() => page < totalPages && handlePageChange(page + 1)}
              className={page >= totalPages ? 'pointer-events-none opacity-50 cursor-pointer' : 'cursor-pointer'}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  };

  return (
    <div className="home-page">
      <section className="campus-hero" aria-labelledby="welcome-title">
        <div className="hero-copy">
          <span className="eyebrow">OUR CAMPUS, OUR STORIES</span>
          <h1 id="welcome-title">让校园生活，<br />多一点<span>共鸣。</span></h1>
          <p>新鲜事、小烦恼、好想法，<br className="sm:hidden" />都能在这里找到同频的回应。</p>
          <a className="hero-action" href="#create-post"><Sparkles size={17} /> 分享校园日常</a>
        </div>
        <CampusArtwork className="hero-artwork" />
        <span className="hero-note">在这里，遇见校园的另一面。</span>
      </section>

      <div className="community-grid">
        <aside className="category-sidebar" aria-label="帖子分类">
          <Card className="category-card">
            <div className="sidebar-heading"><span className="eyebrow">EXPLORE</span><h2>发现校园</h2></div>
            <button type="button" className="category-toggle" onClick={() => setCategoryExpanded(v => !v)} aria-expanded={categoryExpanded} aria-controls="category-list">
              {currentCategoryName || '选择分类'} {categoryExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            <div id="category-list" className={`category-list ${categoryExpanded ? 'is-expanded' : ''}`}>
              <button className={`category-item ${!categoryId ? 'is-active' : ''}`} aria-pressed={!categoryId} onClick={() => handleCategoryClick('')}><span className="category-icon"><Hash size={18} /></span> 全部帖子</button>
              {categories.map((cat, index) => {
                const Icon = [Coffee, BookOpen, MessageSquare, Sparkles][index % 4];
                return <button key={cat.id} className={`category-item ${categoryId === cat.id ? 'is-active' : ''}`} aria-pressed={categoryId === cat.id} onClick={() => handleCategoryClick(cat.id)}><span className="category-icon"><Icon size={18} /></span>{cat.name}</button>;
              })}
            </div>
            <div className="sidebar-signoff"><BookOpen size={22} />每一种校园生活<br />都值得被看见。</div>
          </Card>
        </aside>

        <section className="feed-column" aria-label="校园帖子">
          <div id="create-post" className="composer-anchor"><CreatePostCard categories={categories} onPosted={fetchPosts} /></div>
          <div className="feed-heading"><div><span className="eyebrow">CAMPUS FEED</span><h2>{currentCategoryName || '校园动态'}</h2></div><span className="feed-count" aria-live="polite">{loading ? '正在加载' : error ? '暂时无法加载' : `${total} 篇讨论`}</span></div>
          <div className="feed-toolbar">
            <form onSubmit={handleSearch} className="feed-search" role="search">
              <Search size={18} aria-hidden="true" />
              <Input aria-label="搜索校园帖子" value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder="搜一搜，校园里有什么新鲜事" />
              <button type="submit" aria-label="提交搜索">搜索</button>
            </form>
            <div className="sort-tabs" aria-label="排序方式">
              <button className={sortBy === 'latest' ? 'is-active' : ''} aria-pressed={sortBy === 'latest'} onClick={() => handleSortChange('latest')}><Clock size={15} />最新</button>
              <button className={sortBy === 'hot' ? 'is-active' : ''} aria-pressed={sortBy === 'hot'} onClick={() => handleSortChange('hot')}><TrendingUp size={15} />最热</button>
            </div>
          </div>
          {loading ? (
            <div className="space-y-3" role="status" aria-label="正在加载帖子">{[0, 1, 2].map(i => <Card key={i} className="p-6 animate-pulse"><div className="h-4 bg-slate-200 rounded w-1/3 mb-4" /><div className="h-5 bg-slate-100 rounded w-3/4 mb-3" /><div className="h-4 bg-slate-100 rounded w-full" /></Card>)}</div>
          ) : error ? (
            <Card className="feed-empty" role="alert"><FileText size={30} /><h3>暂时没有连上校园</h3><p>{error}</p><Button variant="outline" onClick={fetchPosts}>重新加载</Button></Card>
          ) : posts.length === 0 ? (
            <Card className="feed-empty"><Empty><EmptyHeader><EmptyMedia variant="icon"><MessageSquare className="size-6" /></EmptyMedia><EmptyTitle>{keyword ? '暂时没有找到相关讨论' : '故事，从第一篇分享开始'}</EmptyTitle><EmptyDescription>{keyword ? '换一个关键词，或看看其他分类。' : '今天的校园里，有什么值得分享的小事？'}</EmptyDescription></EmptyHeader></Empty></Card>
          ) : (
            <>
              <div className="post-list">{posts.map(post => (
                <article key={post.id} className="post-card">
                  <div className="post-author"><span className="author-avatar" aria-hidden="true">{post.authorName?.slice(0, 1) || '同'}</span><span>{post.authorName}<time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time></span><Badge variant="secondary">{post.categoryName}</Badge></div>
                  <div className="post-preview"><div className="post-copy"><h3><Link to={`/post/${post.id}`}>{post.title}</Link></h3><p>{truncateContent(post.content, 140)}</p></div>{post.images?.length > 0 && <Image src={post.images[0]} alt={post.title} className="post-thumbnail" />}</div>
                  <div className="post-metrics"><span title="浏览量"><Eye size={15} />{post.viewCount}<span className="sr-only">次浏览</span></span><span title="评论"><MessageSquare size={15} />{post.commentCount}<span className="sr-only">条评论</span></span><span title="点赞"><Heart size={15} />{post.likeCount}<span className="sr-only">次点赞</span></span><span title="收藏"><Bookmark size={15} />{post.favoriteCount}<span className="sr-only">次收藏</span></span></div>
                </article>
              ))}</div>
              {renderPagination()}
            </>
          )}
        </section>

        <aside className="community-aside" aria-label="社区指南">
          <Card className="welcome-card"><span className="aside-icon"><Coffee size={22} /></span><h2>课间，来坐坐。</h2><p>从一道难题，到一场日落。<br />校园的每一面，都有人和你一起发现。</p><Link to="/register">加入我们的校园</Link></Card>
          <Card className="community-guide"><span className="eyebrow">A LITTLE REMINDER</span><h2><ShieldCheck size={19} /> 好的交流，从你开始</h2><div><strong>真诚分享</strong><p>记录自己的经历，让信息更有价值。</p></div><div><strong>尊重不同</strong><p>观点可以不同，表达保持友善。</p></div><div><strong>保护隐私</strong><p>分享之前，留意自己与他人的个人信息。</p></div></Card>
          <p className="aside-footnote">把平凡的日子，<br />聊成难忘的校园时光。</p>
        </aside>
      </div>
    </div>
  );
};

export default HomePage;
