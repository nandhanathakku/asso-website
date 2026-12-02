import React from 'react';
import {Routes,Route,useLocation,Navigate} from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Login from './admin/Login';
import Dashboard from './admin/Dashboard';import ProjectForm from './admin/ProjectForm';import GalleryForm from './admin/GalleryForm';
function Protected({children}){return localStorage.getItem('asso_access')?children:<Navigate to="/admin/login" replace/>;}
function Layout(){const location=useLocation();useEffect(()=>{window.scrollTo(0,0);},[location.pathname]);const admin=location.pathname.startsWith('/admin');return <>{!admin&&<Header/>}<Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<Projects/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="/admin/login" element={<Login/>}/><Route path="/admin" element={<Protected><Dashboard/></Protected>}/><Route path="/admin/projects/new" element={<Protected><ProjectForm/></Protected>}/><Route path="/admin/projects/:id" element={<Protected><ProjectForm/></Protected>}/><Route path="/admin/gallery/new" element={<Protected><GalleryForm/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>{!admin&&<Footer/>}</>}
export default function App(){return <Layout/>;}
