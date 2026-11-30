import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return <main className="not-found"><Compass aria-hidden="true" /><span className="eyebrow">PAGE NOT FOUND · 404</span><h1>这条小路，暂时没有通向校园。</h1><p>页面可能已移动，回到广场继续发现吧。</p><Link className="hero-action" to="/">返回校园广场</Link></main>;
}
