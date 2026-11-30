import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import CampusArtwork from './CampusArtwork';

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="auth-shell">
      <aside className="auth-story">
        <Link to="/" className="campus-brand"><span className="brand-mark"><GraduationCap /></span><span>校园论坛<small>CAMPUS COMMUNITY</small></span></Link>
        <div className="auth-story-content">
          <span className="eyebrow">HELLO, CAMPUS.</span>
          <h2>校园很大，<br />我们在这里相遇。</h2>
          <p>分享日常的闪光，交换有趣的想法。<br />让每一个声音，都找到回应。</p>
          <CampusArtwork className="auth-artwork" />
        </div>
        <p className="auth-story-footer">属于校园，也属于每一个你。</p>
      </aside>
      <main className="auth-form-area">
        <Link to="/" className="auth-back">返回校园论坛</Link>
        {children}
        <p className="auth-form-footer">真诚交流 · 友善相待 · 一起成长</p>
      </main>
    </div>
  );
}
