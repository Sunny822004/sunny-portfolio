import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Lock, LayoutDashboard, FileText, Image as ImageIcon, 
  Award, MessageSquare, Settings, LogOut, 
  Eye, Edit, Trash2, Plus, User, Upload, Menu
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { projectsData, certificatesData, galleryData } from '../data/portfolioData';

// Admin credentials
const ADMIN_EMAIL = 'sunnygbhatkar@gmail.com';
const ADMIN_PASSWORD = 'Sunny@321';

// Types
interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
  read: boolean;
}

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  image?: string;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  image?: string;
}

interface GalleryItem {
  id: string;
  src: string;
  category: string;
  caption: string;
}

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Data states
  const [messages, setMessages] = useState<Message[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  // Modal states
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteItem, setDeleteItem] = useState<{ type: string; id: string } | null>(null);

  // Form states
  const [projectForm, setProjectForm] = useState({ id: '', title: '', description: '', category: '', status: 'Published' });
  const [certificateForm, setCertificateForm] = useState({ id: '', title: '', issuer: '', year: '', category: '' });
  const [galleryForm, setGalleryForm] = useState({ id: '', src: '', category: 'Personal', caption: '' });
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedMessages = localStorage.getItem('contactMessages');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }

    // Initialize with portfolio data
    const initialProjects = projectsData.map(p => ({
      id: p.id,
      title: p.title,
      description: p.description,
      category: p.category,
      status: 'Published',
      image: p.image
    }));
    setProjects(initialProjects);

    const initialCertificates = certificatesData.map((c, i) => ({
      id: c.id || `cert-${i}`,
      title: c.title,
      issuer: c.issuer,
      year: c.year,
      category: c.category,
      image: c.image
    }));
    setCertificates(initialCertificates);

    const initialGallery = galleryData.map(g => ({
      id: g.id.toString(),
      src: g.src,
      category: g.category,
      caption: g.caption
    }));
    setGallery(initialGallery);
  }, []);

  // Save messages to localStorage
  const saveMessages = (msgs: Message[]) => {
    localStorage.setItem('contactMessages', JSON.stringify(msgs));
    setMessages(msgs);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (loginData.email === ADMIN_EMAIL && loginData.password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      toast.success('Welcome to Admin Panel');
    } else {
      toast.error('Invalid credentials');
    }
    
    setIsLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: '', password: '' });
    setActiveTab('dashboard');
    toast.success('Logged out successfully');
  };

  // Project CRUD
  const handleSaveProject = () => {
    if (!projectForm.title || !projectForm.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (isEditing) {
      setProjects(prev => prev.map(p => p.id === projectForm.id ? { ...projectForm } : p));
      toast.success('Project updated successfully');
    } else {
      const newProject = { ...projectForm, id: Date.now().toString() };
      setProjects(prev => [...prev, newProject]);
      toast.success('Project added successfully');
    }
    setShowProjectModal(false);
    setProjectForm({ id: '', title: '', description: '', category: '', status: 'Published' });
    setIsEditing(false);
  };

  const handleEditProject = (project: Project) => {
    setProjectForm(project);
    setIsEditing(true);
    setShowProjectModal(true);
  };

  const handleDeleteProject = (id: string) => {
    setDeleteItem({ type: 'project', id });
    setShowDeleteModal(true);
  };

  // Certificate CRUD
  const handleSaveCertificate = () => {
    if (!certificateForm.title || !certificateForm.issuer || !certificateForm.year) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (isEditing) {
      setCertificates(prev => prev.map(c => c.id === certificateForm.id ? { ...certificateForm } : c));
      toast.success('Certificate updated successfully');
    } else {
      const newCert = { ...certificateForm, id: Date.now().toString() };
      setCertificates(prev => [...prev, newCert]);
      toast.success('Certificate added successfully');
    }
    setShowCertificateModal(false);
    setCertificateForm({ id: '', title: '', issuer: '', year: '', category: '' });
    setIsEditing(false);
  };

  const handleEditCertificate = (cert: Certificate) => {
    setCertificateForm(cert);
    setIsEditing(true);
    setShowCertificateModal(true);
  };

  const handleDeleteCertificate = (id: string) => {
    setDeleteItem({ type: 'certificate', id });
    setShowDeleteModal(true);
  };

  // Gallery CRUD
  const handleSaveGallery = () => {
    if (!galleryForm.src || !galleryForm.caption) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (isEditing) {
      setGallery(prev => prev.map(g => g.id === galleryForm.id ? { ...galleryForm } : g));
      toast.success('Gallery item updated successfully');
    } else {
      const newItem = { ...galleryForm, id: Date.now().toString() };
      setGallery(prev => [...prev, newItem]);
      toast.success('Gallery item added successfully');
    }
    setShowGalleryModal(false);
    setGalleryForm({ id: '', src: '', category: 'Personal', caption: '' });
    setIsEditing(false);
  };

  const handleEditGallery = (item: GalleryItem) => {
    setGalleryForm(item);
    setIsEditing(true);
    setShowGalleryModal(true);
  };

  const handleDeleteGallery = (id: string) => {
    setDeleteItem({ type: 'gallery', id });
    setShowDeleteModal(true);
  };

  // Message actions
  const handleViewMessage = (msg: Message) => {
    setSelectedMessage(msg);
    setShowMessageModal(true);
    if (!msg.read) {
      const updated = messages.map(m => m.id === msg.id ? { ...m, read: true } : m);
      saveMessages(updated);
    }
  };

  const handleDeleteMessage = (id: string) => {
    setDeleteItem({ type: 'message', id });
    setShowDeleteModal(true);
  };

  // Confirm delete
  const confirmDelete = () => {
    if (!deleteItem) return;

    switch (deleteItem.type) {
      case 'project':
        setProjects(prev => prev.filter(p => p.id !== deleteItem.id));
        break;
      case 'certificate':
        setCertificates(prev => prev.filter(c => c.id !== deleteItem.id));
        break;
      case 'gallery':
        setGallery(prev => prev.filter(g => g.id !== deleteItem.id));
        break;
      case 'message':
        const updated = messages.filter(m => m.id !== deleteItem.id);
        saveMessages(updated);
        break;
    }

    toast.success(`${deleteItem.type.charAt(0).toUpperCase() + deleteItem.type.slice(1)} deleted successfully`);
    setShowDeleteModal(false);
    setDeleteItem(null);
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FileText },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const unreadCount = messages.filter(m => !m.read).length;

  // Login Page
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-2xl font-bold">Admin Login</h1>
              <p className="text-muted-foreground text-sm mt-2">
                Sign in to access the admin panel
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="sunnygbhatkar@gmail.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen pt-16">
      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-card border-r border-border min-h-[calc(100vh-4rem)] fixed left-0 top-16">
          <div className="p-4">
            <div className="flex items-center gap-3 mb-6 p-3 bg-muted rounded-lg">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Admin</p>
                <p className="text-xs text-muted-foreground truncate">sunnygbhatkar@gmail.com</p>
              </div>
            </div>

            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                      activeTab === item.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-muted-foreground'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                    {item.id === 'messages' && unreadCount > 0 && (
                      <span className="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-6 border-t border-border">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Header */}
        <div className="lg:hidden fixed top-16 left-0 right-0 bg-card border-b border-border p-3 z-40 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-muted"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-medium">{sidebarItems.find(i => i.id === activeTab)?.label}</span>
          <div className="w-8" />
        </div>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
              className="lg:hidden fixed left-0 top-16 bottom-0 w-64 bg-card border-r border-border z-50"
            >
              <div className="p-4">
                <nav className="space-y-1">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeTab === item.id
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted text-muted-foreground'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.label}
                        {item.id === 'messages' && unreadCount > 0 && (
                          <span className="ml-auto px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                            {unreadCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-6 pt-6 border-t border-border">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-4 lg:p-8 pt-20 lg:pt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {/* Dashboard */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Dashboard</h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Projects', value: projects.length.toString(), icon: FileText },
                      { label: 'Gallery', value: gallery.length.toString(), icon: ImageIcon },
                      { label: 'Certificates', value: certificates.length.toString(), icon: Award },
                      { label: 'Messages', value: messages.length.toString(), icon: MessageSquare },
                    ].map((stat) => {
                      const Icon = stat.icon;
                      return (
                        <div key={stat.label} className="bg-card border border-border rounded-xl p-4">
                          <Icon className="w-5 h-5 text-primary mb-2" />
                          <div className="text-2xl font-bold">{stat.value}</div>
                          <div className="text-sm text-muted-foreground">{stat.label}</div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-card border border-border rounded-xl p-6">
                      <h3 className="font-semibold mb-4">Recent Messages</h3>
                      <div className="space-y-3">
                        {messages.slice(0, 3).map((msg) => (
                          <div key={msg.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div>
                              <p className="font-medium text-sm">{msg.name}</p>
                              <p className="text-xs text-muted-foreground truncate max-w-[200px]">{msg.message}</p>
                            </div>
                            <span className={`w-2 h-2 rounded-full ${msg.read ? 'bg-green-500' : 'bg-primary'}`} />
                          </div>
                        ))}
                        {messages.length === 0 && (
                          <p className="text-muted-foreground text-sm text-center py-4">No messages yet</p>
                        )}
                      </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-6">
                      <h3 className="font-semibold mb-4">Quick Actions</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="gap-2" onClick={() => { setIsEditing(false); setProjectForm({ id: '', title: '', description: '', category: '', status: 'Published' }); setShowProjectModal(true); }}>
                          <Plus className="w-4 h-4" />
                          Add Project
                        </Button>
                        <Button variant="outline" className="gap-2" onClick={() => { setIsEditing(false); setGalleryForm({ id: '', src: '', category: 'Personal', caption: '' }); setShowGalleryModal(true); }}>
                          <Upload className="w-4 h-4" />
                          Upload Image
                        </Button>
                        <Button variant="outline" className="gap-2" onClick={() => { setIsEditing(false); setCertificateForm({ id: '', title: '', issuer: '', year: '', category: '' }); setShowCertificateModal(true); }}>
                          <Plus className="w-4 h-4" />
                          Add Certificate
                        </Button>
                        <Button variant="outline" className="gap-2" onClick={() => setActiveTab('messages')}>
                          <MessageSquare className="w-4 h-4" />
                          View Messages
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Projects */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <h2 className="text-2xl font-bold">Projects</h2>
                    <Button className="gap-2" onClick={() => { setIsEditing(false); setProjectForm({ id: '', title: '', description: '', category: '', status: 'Published' }); setShowProjectModal(true); }}>
                      <Plus className="w-4 h-4" />
                      Add Project
                    </Button>
                  </div>

                  <div className="bg-card border border-border rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted">
                          <tr>
                            <th className="text-left p-4 text-sm font-medium">Title</th>
                            <th className="text-left p-4 text-sm font-medium">Category</th>
                            <th className="text-left p-4 text-sm font-medium">Status</th>
                            <th className="text-right p-4 text-sm font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((project) => (
                            <tr key={project.id} className="border-t border-border">
                              <td className="p-4">{project.title}</td>
                              <td className="p-4">{project.category}</td>
                              <td className="p-4">
                                <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded-full">
                                  {project.status}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <div className="flex justify-end gap-2">
                                  <Button variant="ghost" size="icon" onClick={() => handleEditProject(project)}>
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="icon" onClick={() => handleDeleteProject(project.id)}>
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Gallery */}
              {activeTab === 'gallery' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <h2 className="text-2xl font-bold">Gallery</h2>
                    <Button className="gap-2" onClick={() => { setIsEditing(false); setGalleryForm({ id: '', src: '', category: 'Personal', caption: '' }); setShowGalleryModal(true); }}>
                      <Upload className="w-4 h-4" />
                      Upload Image
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {gallery.map((item) => (
                      <div key={item.id} className="bg-card border border-border rounded-xl overflow-hidden">
                        <div className="aspect-square">
                          <img src={item.src} alt={item.caption} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                          <p className="text-sm font-medium truncate">{item.caption}</p>
                          <p className="text-xs text-muted-foreground">{item.category}</p>
                          <div className="flex gap-1 mt-2">
                            <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => handleEditGallery(item)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="w-8 h-8 text-red-500" onClick={() => handleDeleteGallery(item.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Certificates */}
              {activeTab === 'certificates' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <h2 className="text-2xl font-bold">Certificates</h2>
                    <Button className="gap-2" onClick={() => { setIsEditing(false); setCertificateForm({ id: '', title: '', issuer: '', year: '', category: '' }); setShowCertificateModal(true); }}>
                      <Plus className="w-4 h-4" />
                      Add Certificate
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {certificates.map((cert) => (
                      <div key={cert.id} className="bg-card border border-border rounded-xl p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">{cert.title}</h4>
                            <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                            <p className="text-xs text-muted-foreground">{cert.year} • {cert.category}</p>
                          </div>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => handleEditCertificate(cert)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="w-8 h-8 text-red-500" onClick={() => handleDeleteCertificate(cert.id)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages */}
              {activeTab === 'messages' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <h2 className="text-2xl font-bold">Messages</h2>
                    {unreadCount > 0 && (
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>

                  <div className="bg-card border border-border rounded-xl overflow-hidden">
                    {messages.length === 0 ? (
                      <div className="p-8 text-center text-muted-foreground">
                        <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No messages yet</p>
                      </div>
                    ) : (
                      messages.map((msg) => (
                        <div key={msg.id} className="p-4 border-b border-border last:border-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className="font-medium">{msg.name}</p>
                                {!msg.read && (
                                  <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                                    New
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{msg.email}</p>
                              <p className="mt-2 text-sm line-clamp-2">{msg.message}</p>
                            </div>
                            <div className="text-right ml-4">
                              <p className="text-xs text-muted-foreground">{new Date(msg.date).toLocaleDateString()}</p>
                              <div className="flex gap-1 mt-2">
                                <Button variant="ghost" size="icon" className="w-8 h-8" onClick={() => handleViewMessage(msg)}>
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="w-8 h-8 text-red-500" onClick={() => handleDeleteMessage(msg.id)}>
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Settings */}
              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Settings</h2>
                  
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Admin Information</h3>
                    <div className="space-y-4">
                      <div>
                        <Label>Email</Label>
                        <Input value={ADMIN_EMAIL} disabled className="mt-1" />
                      </div>
                      <div>
                        <Label>Password</Label>
                        <Input value="********" disabled className="mt-1" type="password" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Data Management</h3>
                    <div className="space-y-3">
                      <Button 
                        variant="outline" 
                        className="w-full justify-start gap-2"
                        onClick={() => {
                          localStorage.removeItem('contactMessages');
                          setMessages([]);
                          toast.success('All messages cleared');
                        }}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                        Clear All Messages
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Project Modal */}
      <Dialog open={showProjectModal} onOpenChange={setShowProjectModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Project' : 'Add Project'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} />
            </div>
            <div>
              <Label>Category</Label>
              <Input value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProjectModal(false)}>Cancel</Button>
            <Button onClick={handleSaveProject}>{isEditing ? 'Update' : 'Add'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Certificate Modal */}
      <Dialog open={showCertificateModal} onOpenChange={setShowCertificateModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Certificate' : 'Add Certificate'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input value={certificateForm.title} onChange={(e) => setCertificateForm({ ...certificateForm, title: e.target.value })} />
            </div>
            <div>
              <Label>Issuer</Label>
              <Input value={certificateForm.issuer} onChange={(e) => setCertificateForm({ ...certificateForm, issuer: e.target.value })} />
            </div>
            <div>
              <Label>Year</Label>
              <Input value={certificateForm.year} onChange={(e) => setCertificateForm({ ...certificateForm, year: e.target.value })} />
            </div>
            <div>
              <Label>Category</Label>
              <Input value={certificateForm.category} onChange={(e) => setCertificateForm({ ...certificateForm, category: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCertificateModal(false)}>Cancel</Button>
            <Button onClick={handleSaveCertificate}>{isEditing ? 'Update' : 'Add'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Gallery Modal */}
      <Dialog open={showGalleryModal} onOpenChange={setShowGalleryModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Gallery Item' : 'Add Gallery Item'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Image URL</Label>
              <Input value={galleryForm.src} onChange={(e) => setGalleryForm({ ...galleryForm, src: e.target.value })} placeholder="/images/gallery/..." />
            </div>
            <div>
              <Label>Caption</Label>
              <Input value={galleryForm.caption} onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })} />
            </div>
            <div>
              <Label>Category</Label>
              <select 
                value={galleryForm.category} 
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="Personal">Personal</option>
                <option value="Projects">Projects</option>
                <option value="Sports">Sports</option>
                <option value="Travel">Travel</option>
                <option value="College">College</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowGalleryModal(false)}>Cancel</Button>
            <Button onClick={handleSaveGallery}>{isEditing ? 'Update' : 'Add'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Message Modal */}
      <Dialog open={showMessageModal} onOpenChange={setShowMessageModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Message from {selectedMessage?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-muted-foreground">Email</Label>
              <p>{selectedMessage?.email}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Date</Label>
              <p>{selectedMessage && new Date(selectedMessage.date).toLocaleString()}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Message</Label>
              <p className="mt-1 p-3 bg-muted rounded-lg">{selectedMessage?.message}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMessageModal(false)}>Close</Button>
            <Button 
              onClick={() => {
                if (selectedMessage) {
                  window.location.href = `mailto:${selectedMessage.email}`;
                }
              }}
            >
              Reply via Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            Are you sure you want to delete this {deleteItem?.type}? This action cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
