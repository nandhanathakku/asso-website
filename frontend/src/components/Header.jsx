import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Home','/'],['About','/about'],['Projects','/projects'],['Gallery','/gallery'],['Contact','/contact']];
  return <header className="site-header"><div className="container nav-wrap">
    <Link to="/" className="brand" onClick={()=>setOpen(false)}>
      <div className="brand-mark">ASSO</div><div><strong>ASSO</strong><small>Attappady Social Service Organisation</small></div>
    </Link>
    <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    <nav className={open?'nav-links open':'nav-links'}>{links.map(([name,path])=><NavLink key={path} to={path} onClick={()=>setOpen(false)}>{name}</NavLink>)}<Link className="nav-admin" to="/admin/login" onClick={()=>setOpen(false)}>Admin Login</Link></nav>
  </div></header>;
}
